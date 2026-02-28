import List "mo:core/List";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";

actor {
  type ModuleMetadata = {
    name : Text;
    directory : Text;
    contents : [Text];
    description : Text;
  };

  type DocumentationEntry = {
    functionName : Text;
    codeSnippet : Text;
    usageExample : Text;
    description : Text;
  };

  let modules = Map.empty<Text, ModuleMetadata>();
  let documentation = Map.empty<Text, DocumentationEntry>();

  public shared ({ caller }) func addModule(name : Text, directory : Text, contents : [Text], description : Text) : async () {
    let metadata : ModuleMetadata = {
      name;
      directory;
      contents;
      description;
    };
    modules.add(name, metadata);
  };

  public query ({ caller }) func getModule(name : Text) : async ModuleMetadata {
    switch (modules.get(name)) {
      case (null) { Runtime.trap("Module not found") };
      case (?metadata) { metadata };
    };
  };

  public query ({ caller }) func listModules() : async [ModuleMetadata] {
    let entries = List.empty<ModuleMetadata>();
    for ((_, metadata) in modules.entries()) {
      entries.add(metadata);
    };
    entries.toArray();
  };

  public shared ({ caller }) func addDocumentation(functionName : Text, codeSnippet : Text, usageExample : Text, description : Text) : async () {
    let entry : DocumentationEntry = {
      functionName;
      codeSnippet;
      usageExample;
      description;
    };
    documentation.add(functionName, entry);
  };

  public query ({ caller }) func getDocumentation(functionName : Text) : async DocumentationEntry {
    switch (documentation.get(functionName)) {
      case (null) { Runtime.trap("Documentation not found") };
      case (?entry) { entry };
    };
  };

  public query ({ caller }) func listAllDocumentation() : async [DocumentationEntry] {
    let entries = List.empty<DocumentationEntry>();
    for ((_, entry) in documentation.entries()) {
      entries.add(entry);
    };
    entries.toArray();
  };
};
