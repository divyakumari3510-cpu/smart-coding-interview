
import { useState } from "react";
import { useParams } from "react-router-dom";
import Editor from "@monaco-editor/react";

import { DashboardLayout } from "@/components/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { codeAPI } from "@/services/api";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

import { Loader2, Play, Bug, FlaskConical } from "lucide-react";
import { toast } from "sonner";

const templates: any = {
  javascript: `// Write your code here
console.log("Hello World"); `,

  python: `# Write your code here
print("Hello World")`,

  java: `public class Main {
  public static void main(String[] args) {
    System.out.println("Hello World");
  }
} `,

  cpp: `#include <iostream>
using namespace std;

int main() {
  cout << "Hello World";
  return 0;
} `,

  c: `#include <stdio.h>

int main() {
  printf("Hello World");
  return 0;
} `
};

const CodeEditor = () => {

  const { id } = useParams();

  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState(templates.javascript);
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const runCode = async () => {

    setLoading(true);
    setOutput("");

    try {

      const res = await codeAPI.run({
        code,
        language,
        input
      });

      setOutput(res.data?.output || JSON.stringify(res.data));

      toast.success("Code executed");

    } catch (err: any) {

      setOutput(err?.response?.data?.error || "Execution failed");

      toast.error("Execution failed");

    } finally {

      setLoading(false);

    }

  };

  const compileCode = async () => {

    setLoading(true);
    setOutput("");

    try {

      const res = await codeAPI.compile({
        code,
        language
      });

      setOutput(res.data?.output || "Compilation successful");

      toast.success("Compiled");

    } catch (err: any) {

      setOutput(err?.response?.data?.error || "Compilation failed");

      toast.error("Compilation failed");

    } finally {

      setLoading(false);

    }

  };

  const runTestCase = async () => {

    if (!id) {
      toast.error("Question ID missing in URL");
      return;
    }

    setLoading(true);
    setOutput("");

    try {

      const res = await codeAPI.testcase({
        code,
        language,
        input,
        questionId: id
      });

      setOutput(JSON.stringify(res.data, null, 2));

      toast.success("Test cases executed");

    } catch (err: any) {

      setOutput(err?.response?.data?.error || "Test failed");

      toast.error("Test failed");

    } finally {

      setLoading(false);

    }

  };

  const changeLanguage = (lang: string) => {

    setLanguage(lang);
    setCode(templates[lang]);

  };

  return (

    <DashboardLayout>

      <PageHeader
        title="Code Editor"
        description={`Question ID: ${id || "Not provided"} `}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        <div className="lg:col-span-2">

          <Card className="overflow-hidden">

            <div className="flex items-center justify-between p-3 border-b">

              <Select value={language} onValueChange={changeLanguage}>

                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>

                <SelectContent>
                  {["javascript", "python", "java", "cpp", "c"].map((l) => (
                    <SelectItem key={l} value={l}>{l}</SelectItem>
                  ))}
                </SelectContent>

              </Select>

              <div className="flex gap-2">

                <Button
                  size="sm"
                  variant="outline"
                  onClick={compileCode}
                  disabled={loading}
                >
                  <Bug className="h-4 w-4 mr-1" />
                  Compile
                </Button>

                <Button
                  size="sm"
                  variant="outline"
                  onClick={runTestCase}
                  disabled={loading}
                >
                  <FlaskConical className="h-4 w-4 mr-1" />
                  Test
                </Button>

                <Button
                  size="sm"
                  onClick={runCode}
                  disabled={loading}
                >
                  {loading ? (
                    <Loader2 className="h-4 w-4 animate-spin mr-1" />
                  ) : (
                    <Play className="h-4 w-4 mr-1" />
                  )}
                  Run
                </Button>

              </div>

            </div>

            <div className="h-[500px]">

              <Editor
                height="100%"
                language={language}
                value={code}
                onChange={(v) => setCode(v || "")}
                theme="vs-dark"
              />

            </div>

          </Card>

        </div>

        <div className="space-y-4">

          <Card>

            <CardContent className="p-4">

              <h4 className="text-sm font-semibold">
                Input
              </h4>

              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                rows={5}
                placeholder="Enter input..."
              />

            </CardContent>

          </Card>

          <Card>

            <CardContent className="p-4">

              <h4 className="text-sm font-semibold">
                Output
              </h4>

              <pre className="text-sm bg-muted p-3 rounded-md min-h-[200px] overflow-auto">
                {output || "Output will appear here..."}
              </pre>

            </CardContent>

          </Card>

        </div>

      </div>

    </DashboardLayout>

  );

};

export default CodeEditor;

