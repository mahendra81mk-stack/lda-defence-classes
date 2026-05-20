import Map "mo:core/Map";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Int "mo:core/Int";
import Nat "mo:core/Nat";
import AITestTypes "../types/ai-tests";

module {
  public type Question = AITestTypes.Question;
  public type AITestRequest = AITestTypes.AITestRequest;
  public type AITestResult = AITestTypes.AITestResult;
  public type QuotaStatus = AITestTypes.QuotaStatus;
  public type DailyCount = AITestTypes.DailyCount;

  // IC management canister for http_request
  type HttpHeader = { name : Text; value : Text };
  type HttpRequestResult = { status : Nat; headers : [HttpHeader]; body : Blob };
  type IC = actor {
    http_request : ({
      url : Text;
      max_response_bytes : ?Nat64;
      method : { #get; #head; #post };
      headers : [HttpHeader];
      body : ?Blob;
      transform : ?{
        function : shared ({ response : HttpRequestResult; context : Blob }) -> async HttpRequestResult;
        context : Blob;
      };
      is_replicated : ?Bool;
    }) -> async HttpRequestResult;
  };

  let ic : IC = actor "aaaaa-aa";

  // Placeholder API key — real key is set via canister environment / redeploy
  let openAiApiKey : Text = "sk-placeholder";

  // ---------- date helpers ----------

  func nowDateText() : Text {
    let secs : Int = Time.now() / 1_000_000_000;
    let days : Int = secs / 86400;
    days.toText()
  };

  // ---------- quota ----------

  public func checkAndIncrementQuota(
    quotaCounts : Map.Map<Text, DailyCount>,
    userId : Text,
    isPremium : Bool,
  ) : Bool {
    if (isPremium) { return true };
    let today = nowDateText();
    switch (quotaCounts.get(userId)) {
      case null {
        quotaCounts.add(userId, { count = 1; date = today });
        true;
      };
      case (?entry) {
        if (entry.date != today) {
          quotaCounts.add(userId, { count = 1; date = today });
          true;
        } else if (entry.count < 1) {
          quotaCounts.add(userId, { count = entry.count + 1; date = today });
          true;
        } else {
          false;
        };
      };
    };
  };

  public func getQuotaStatus(
    quotaCounts : Map.Map<Text, DailyCount>,
    userId : Text,
    isPremium : Bool,
  ) : QuotaStatus {
    let today = nowDateText();
    let limit : Nat = if (isPremium) { 999 } else { 1 };
    switch (quotaCounts.get(userId)) {
      case null {
        { used = 0; limit; isPremium; resetsAt = "Tomorrow" };
      };
      case (?entry) {
        let used = if (entry.date == today) { entry.count } else { 0 };
        { used; limit; isPremium; resetsAt = "Tomorrow" };
      };
    };
  };

  // ---------- prompt builder ----------

  func buildPrompt(exam : Text, subject : Text, difficulty : Text, count : Nat) : Text {
    "You are an expert Indian defence and government exam coach (Mahendra Sir, ex-retired Army Officer). " #
    "Generate exactly " # count.toText() # " unique MCQ questions for the " # exam # " exam, " #
    "subject: " # subject # ", difficulty: " # difficulty # ". " #
    "Write questions in Hinglish (mix of Hindi and English). " #
    "Each question must be exam-oriented and suitable for SSC GD / Army GD level students. " #
    "Respond with ONLY valid JSON in this exact format, no markdown, no extra text:\n" #
    "{\"questions\":[{\"questionText\":\"Hindi+English question\",\"options\":[\"A. option1\",\"B. option2\",\"C. option3\",\"D. option4\"],\"correctOptionIndex\":0,\"explanation\":\"Short Hinglish explanation\"}]}"
  };

  // ---------- JSON parser ----------

  // Returns the suffix of text beginning right after `needle`, or null
  func findSubstring(text : Text, needle : Text) : ?Text {
    let tArr = text.toArray();
    let nArr = needle.toArray();
    let tLen = tArr.size();
    let nLen = nArr.size();
    if (nLen > tLen) return null;
    var i = 0;
    label search while (i + nLen <= tLen) {
      var matched = true;
      var j = 0;
      while (j < nLen) {
        if (tArr[i + j] != nArr[j]) { matched := false };
        j += 1;
      };
      if (matched) {
        return ?Text.fromArray(tArr.sliceToArray(i + nLen, tLen));
      };
      i += 1;
    };
    null
  };

  // Extract the first balanced block delimited by open/close characters
  func extractBetween(text : Text, open : Char, close : Char) : ?Text {
    let chars = text.toArray();
    var depth : Int = 0;
    var startIdx : Int = -1;
    var i = 0;
    while (i < chars.size()) {
      let c = chars[i];
      if (c == open) {
        if (depth == 0) { startIdx := i };
        depth += 1;
      } else if (c == close) {
        depth -= 1;
        if (depth == 0 and startIdx >= 0) {
          return ?Text.fromArray(chars.sliceToArray(startIdx.toNat(), i + 1));
        };
      };
      i += 1;
    };
    null
  };

  func trimQuotes(t : Text) : Text {
    let s1 = switch (t.stripStart(#char '\"')) {
      case (?s) s;
      case null t;
    };
    switch (s1.stripEnd(#char '\"')) {
      case (?s) s;
      case null s1;
    };
  };

  func extractStringField(obj : Text, field : Text) : ?Text {
    let key = "\"" # field # "\":\"";
    switch (findSubstring(obj, key)) {
      case null null;
      case (?rest) {
        let chars = rest.toArray();
        var i = 0;
        while (i < chars.size() and chars[i] != '\"') {
          i += 1;
        };
        ?Text.fromArray(chars.sliceToArray(0, i));
      };
    };
  };

  func extractNatField(obj : Text, field : Text) : Nat {
    let key = "\"" # field # "\":";
    switch (findSubstring(obj, key)) {
      case null 0;
      case (?rest) {
        let chars = rest.toArray();
        var i = 0;
        while (i < chars.size() and chars[i] == ' ') { i += 1 };
        var j = i;
        while (j < chars.size() and chars[j] >= '0' and chars[j] <= '9') { j += 1 };
        switch (Nat.fromText(Text.fromArray(chars.sliceToArray(i, j)))) {
          case (?n) n;
          case null 0;
        };
      };
    };
  };

  func parseOptionsArray(obj : Text) : [Text] {
    let key = "\"options\":[";
    switch (findSubstring(obj, key)) {
      case null ["A. Option A", "B. Option B", "C. Option C", "D. Option D"];
      case (?rest) {
        let chars = rest.toArray();
        var i = 0;
        var depth : Int = 0;
        var endIdx = chars.size();
        while (i < chars.size()) {
          if (chars[i] == '[') { depth += 1 }
          else if (chars[i] == ']') {
            if (depth == 0) {
              endIdx := i;
              i := chars.size();
            } else {
              depth -= 1;
            };
          };
          i += 1;
        };
        let inner = Text.fromArray(chars.sliceToArray(0, endIdx));
        let parts = inner.split(#char ',');
        var result : [Text] = [];
        for (part in parts) {
          let trimmed = trimQuotes(part.trim(#char ' ').trim(#char '\n').trim(#char '\r'));
          if (not trimmed.isEmpty()) {
            result := result.concat([trimmed]);
          };
        };
        if (result.size() == 4) result
        else ["A. Option A", "B. Option B", "C. Option C", "D. Option D"];
      };
    };
  };

  func parseOneQuestion(raw : Text, idx : Nat, testId : Text) : Question {
    let questionText = switch (extractStringField(raw, "questionText")) {
      case (?t) t;
      case null "Question " # (idx + 1).toText();
    };
    let options = parseOptionsArray(raw);
    let correctOptionIndex = extractNatField(raw, "correctOptionIndex");
    let explanation = switch (extractStringField(raw, "explanation")) {
      case (?t) t;
      case null "Correct answer is option " # (correctOptionIndex + 1).toText();
    };
    {
      id = testId # "-ai-q" # idx.toText();
      testId;
      questionText;
      options;
      correctOptionIndex;
      explanation;
    };
  };

  func parseQuestionsFromJson(json : Text, testId : Text) : [Question] {
    let arrKey = "\"questions\":[";
    switch (findSubstring(json, arrKey)) {
      case null [];
      case (?afterKey) {
        let withBracket = "[" # afterKey;
        switch (extractBetween(withBracket, '[', ']')) {
          case null [];
          case (?arrContent) {
            var qs : [Question] = [];
            var remaining = arrContent;
            var idx = 0;
            label parse loop {
              switch (extractBetween(remaining, '{', '}')) {
                case null break parse;
                case (?objStr) {
                  qs := qs.concat([parseOneQuestion(objStr, idx, testId)]);
                  idx += 1;
                  // Advance past the matched object
                  switch (findSubstring(remaining, objStr)) {
                    case null break parse;
                    case (?afterObj) { remaining := afterObj };
                  };
                };
              };
            };
            qs;
          };
        };
      };
    };
  };

  // ---------- AI call ----------

  public func generateQuestions<system>(
    exam : Text,
    subject : Text,
    difficulty : Text,
    count : Nat,
    testId : Text,
  ) : async { #ok : [Question]; #err : Text } {
    let prompt = buildPrompt(exam, subject, difficulty, count);

    let requestBody : Text =
      "{\"model\":\"gpt-3.5-turbo\",\"temperature\":0.7,\"max_tokens\":3000," #
      "\"messages\":[{\"role\":\"system\",\"content\":\"You are an expert MCQ generator for Indian defence exams.\"}," #
      "{\"role\":\"user\",\"content\":\"" # prompt # "\"}]}";

    let bodyBlob = requestBody.encodeUtf8();

    try {
      let response = await ic.http_request({
        url = "https://api.openai.com/v1/chat/completions";
        max_response_bytes = ?(50_000 : Nat64);
        method = #post;
        headers = [
          { name = "Content-Type"; value = "application/json" },
          { name = "Authorization"; value = "Bearer " # openAiApiKey },
        ];
        body = ?bodyBlob;
        transform = null;
        is_replicated = ?false;
      });

      if (response.status < 200 or response.status >= 300) {
        return #err("OpenAI API returned status: " # response.status.toText());
      };

      switch (response.body.decodeUtf8()) {
        case null { #err("Failed to decode API response") };
        case (?responseText) {
          let contentKey = "\"content\":\"";
          switch (findSubstring(responseText, contentKey)) {
            case null { #err("No content field in API response") };
            case (?afterContent) {
              // Unescape the JSON string value (handles \" and \n sequences)
              let chars = afterContent.toArray();
              var i = 0;
              var escaped = false;
              var contentChars : [Char] = [];
              label readContent while (i < chars.size()) {
                let c = chars[i];
                if (escaped) {
                  if (c == 'n') { contentChars := contentChars.concat(['\n']) }
                  else if (c == '\"') { contentChars := contentChars.concat(['\"']) }
                  else if (c == '\\') { contentChars := contentChars.concat(['\\']) }
                  else { contentChars := contentChars.concat([c]) };
                  escaped := false;
                } else if (c == '\\') {
                  escaped := true;
                } else if (c == '\"') {
                  break readContent;
                } else {
                  contentChars := contentChars.concat([c]);
                };
                i += 1;
              };
              let contentJson = Text.fromArray(contentChars);
              let parsed = parseQuestionsFromJson(contentJson, testId);
              if (parsed.size() == 0) {
                let directParsed = parseQuestionsFromJson(responseText, testId);
                if (directParsed.size() == 0) {
                  #err("Could not parse questions from AI response")
                } else {
                  #ok(directParsed)
                };
              } else {
                #ok(parsed)
              };
            };
          };
        };
      };
    } catch (_e) {
      #err("HTTP outcall failed: network error");
    };
  };
};
