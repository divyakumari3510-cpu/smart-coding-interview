
import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { candidateAPI } from "@/services/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Loader2, Code } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const CandidatePractice = () => {

  const [questions, setQuestions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {

    candidateAPI
      .getQuestions()
      .then((res) => {

        const data = res.data?.data || res.data || [];

        const validQuestions = data.filter(
          (q: any) => q.title && q.description
        );

        setQuestions(validQuestions);

      })
      .catch(() => {

        toast.error("Failed to load questions");

      })
      .finally(() => {

        setLoading(false);

      });

  }, []);

  const openEditor = (q: any) => {

    const id = q._id || q.id;

    if (!id) {
      toast.error("Question ID missing");
      return;
    }

    navigate(`/ code / run / ${id} `);

  };

  return (

    <DashboardLayout>

      <PageHeader
        title="Practice"
        description="Solve coding problems to improve your skills"
      />

      {loading ? (

        <div className="flex justify-center py-12">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>

      ) : (

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

          {questions.length === 0 ? (

            <p className="text-muted-foreground col-span-full text-center py-8">
              No practice questions available
            </p>

          ) : (

            questions.map((q: any) => (

              <Card
                key={q._id || q.id}
                className="hover:shadow-elevated transition-shadow cursor-pointer"
                onClick={() => openEditor(q)}
              >

                <CardHeader className="pb-2">
                  <CardTitle className="text-base">
                    {q.title}
                  </CardTitle>
                </CardHeader>

                <CardContent>

                  <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                    {q.description}
                  </p>

                  <div className="flex items-center justify-between">

                    <Badge
                      variant={
                        q.difficulty === "hard"
                          ? "destructive"
                          : q.difficulty === "medium"
                            ? "default"
                            : "secondary"
                      }
                    >
                      {q.difficulty}
                    </Badge>

                    <Button size="sm" variant="ghost">
                      <Code className="h-4 w-4 mr-1" />
                      Solve
                    </Button>

                  </div>

                </CardContent>

              </Card>

            ))

          )}

        </div>

      )}

    </DashboardLayout>

  );

};

export default CandidatePractice;
