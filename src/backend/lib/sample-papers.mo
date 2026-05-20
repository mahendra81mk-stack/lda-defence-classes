import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Types "../types/sample-papers";

module {
  public type SamplePaper = Types.SamplePaper;
  public type SamplePaperInput = Types.SamplePaperInput;

  func generateId(store : Map.Map<Text, SamplePaper>) : Text {
    let size = store.values().toArray().size();
    "sp-" # debug_show(size + 1)
  };

  public func addSamplePaper(store : Map.Map<Text, SamplePaper>, input : SamplePaperInput) : Text {
    let id = generateId(store);
    let paper : SamplePaper = {
      id;
      title = input.title;
      examCategory = input.examCategory;
      subject = input.subject;
      year = input.year;
      fileUrl = input.fileUrl;
      fileName = input.fileName;
      fileSize = input.fileSize;
      uploadedAt = Time.now();
      downloadCount = 0;
      description = input.description;
    };
    store.add(id, paper);
    id
  };

  public func getSamplePapers(store : Map.Map<Text, SamplePaper>) : [SamplePaper] {
    store.values().toArray()
  };

  public func getSamplePapersByExam(store : Map.Map<Text, SamplePaper>, examCategory : Text) : [SamplePaper] {
    let all = store.values();
    all.filter(func(p : SamplePaper) : Bool { p.examCategory == examCategory }).toArray()
  };

  public func getSamplePaperById(store : Map.Map<Text, SamplePaper>, id : Text) : ?SamplePaper {
    store.get(id)
  };

  public func incrementDownload(store : Map.Map<Text, SamplePaper>, id : Text) : Bool {
    switch (store.get(id)) {
      case null { false };
      case (?paper) {
        let updated : SamplePaper = { paper with downloadCount = paper.downloadCount + 1 };
        store.add(id, updated);
        true
      };
    }
  };

  public func seedSamplePapers(store : Map.Map<Text, SamplePaper>) {
    let seeds : [SamplePaperInput] = [
      {
        title = "Army GD Previous Year Paper 2023";
        examCategory = "Army GD";
        subject = "Full Paper";
        year = "2023";
        fileUrl = "#sample-paper-1";
        fileName = "army-gd-2023.pdf";
        fileSize = "2.4 MB";
        description = "Complete Army GD CEE 2023 question paper with answer key. Covers Maths, Reasoning, GK, and Science.";
      },
      {
        title = "Army GD Model Paper 2024";
        examCategory = "Army GD";
        subject = "Full Paper";
        year = "2024";
        fileUrl = "#sample-paper-2";
        fileName = "army-gd-model-2024.pdf";
        fileSize = "1.8 MB";
        description = "Army GD model paper based on latest exam pattern with detailed solutions.";
      },
      {
        title = "SSC GD Previous Year Paper 2023";
        examCategory = "SSC GD";
        subject = "Full Paper";
        year = "2023";
        fileUrl = "#sample-paper-3";
        fileName = "ssc-gd-2023.pdf";
        fileSize = "3.1 MB";
        description = "SSC GD Constable 2023 official paper. Includes all shifts with answer key.";
      },
      {
        title = "SSC GD Practice Set 2024";
        examCategory = "SSC GD";
        subject = "Maths + Reasoning";
        year = "2024";
        fileUrl = "#sample-paper-4";
        fileName = "ssc-gd-practice-2024.pdf";
        fileSize = "1.5 MB";
        description = "High-quality SSC GD practice set focusing on Maths and Reasoning for 2024 preparation.";
      },
      {
        title = "Air Force Agniveer Previous Paper 2023";
        examCategory = "Air Force";
        subject = "Full Paper";
        year = "2023";
        fileUrl = "#sample-paper-5";
        fileName = "airforce-agniveer-2023.pdf";
        fileSize = "2.7 MB";
        description = "Air Force Agniveer Vayu 2023 question paper with complete solutions and explanations.";
      },
      {
        title = "Navy MR/AA Previous Year Paper 2023";
        examCategory = "Navy";
        subject = "Full Paper";
        year = "2023";
        fileUrl = "#sample-paper-6";
        fileName = "navy-mr-aa-2023.pdf";
        fileSize = "2.2 MB";
        description = "Indian Navy MR and AA 2023 exam paper with answer key. Bilingual Hindi/English.";
      },
      {
        title = "NDA Previous Year Paper 2023 (Set A)";
        examCategory = "NDA";
        subject = "Maths + GAT";
        year = "2023";
        fileUrl = "#sample-paper-7";
        fileName = "nda-2023-set-a.pdf";
        fileSize = "4.0 MB";
        description = "NDA 2023 official paper Set A — Mathematics and General Ability Test with complete answer key.";
      },
      {
        title = "MP Police Constable Previous Year Paper 2022";
        examCategory = "Police";
        subject = "Full Paper";
        year = "2022";
        fileUrl = "#sample-paper-8";
        fileName = "mp-police-2022.pdf";
        fileSize = "1.9 MB";
        description = "MP Police Constable 2022 question paper with answer key. Important for state police preparation.";
      },
      {
        title = "Forest Guard Previous Year Paper 2023";
        examCategory = "Forest Guard";
        subject = "Full Paper";
        year = "2023";
        fileUrl = "#sample-paper-9";
        fileName = "forest-guard-2023.pdf";
        fileSize = "1.6 MB";
        description = "Forest Guard 2023 paper covering GK, Science, Maths, and Reasoning sections.";
      },
      {
        title = "Army Agniveer CEE Model Paper 2025";
        examCategory = "Army GD";
        subject = "CEE Mock";
        year = "2025";
        fileUrl = "#sample-paper-10";
        fileName = "agniveer-cee-mock-2025.pdf";
        fileSize = "2.0 MB";
        description = "Army Agniveer CEE 2025 model paper with Hinglish explanations and shortcuts.";
      },
    ];

    for (input in seeds.vals()) {
      let id = generateId(store);
      let paper : SamplePaper = {
        id;
        title = input.title;
        examCategory = input.examCategory;
        subject = input.subject;
        year = input.year;
        fileUrl = input.fileUrl;
        fileName = input.fileName;
        fileSize = input.fileSize;
        uploadedAt = 0;
        downloadCount = 0;
        description = input.description;
      };
      store.add(id, paper);
    };
  };
};
