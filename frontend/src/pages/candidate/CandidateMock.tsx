import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { DashboardLayout } from "@/components/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { candidateAPI } from "@/services/api";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, Play } from "lucide-react";
import { toast } from "sonner";

const CandidateMock = () => {

  const navigate = useNavigate()

  const [started, setStarted] = useState(false)
  const [mockId, setMockId] = useState("")
  const [questions, setQuestions] = useState<any[]>([])
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<any>({})
  const [loading, setLoading] = useState(false)

  /* ✅ TIMER STATE */
  const [timeLeft, setTimeLeft] = useState(25 * 60)


  /* ================= TIMER ================= */

  useEffect(() => {

    if (!started) return

    const timer = setInterval(() => {

      setTimeLeft((prev) => {

        if (prev <= 1) {
          clearInterval(timer)
          submitMock()   // auto submit
          return 0
        }

        return prev - 1

      })

    }, 1000)

    return () => clearInterval(timer)

  }, [started])


  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60


  /* ================= START MOCK ================= */

  const startMock = async () => {

    setLoading(true)

    try {

      const res = await candidateAPI.startMock()

      const mock = res.data.data

      setMockId(mock.mockId)

      setQuestions(mock.questions || [])

      setStarted(true)

      toast.success("Mock Test Started")

    } catch {

      toast.error("Failed to start mock")

    }

    setLoading(false)

  }


  /* ================= SELECT OPTION ================= */

  const selectOption = (option: string) => {

    const qid = questions[current]._id

    setAnswers(prev => ({
      ...prev,
      [qid]: option
    }))

  }


  /* ================= NAVIGATION ================= */

  const nextQuestion = () => {

    if (current < questions.length - 1) {
      setCurrent(current + 1)
    }

  }

  const prevQuestion = () => {

    if (current > 0) {
      setCurrent(current - 1)
    }

  }


  /* ================= SUBMIT MOCK ================= */

  const submitMock = async () => {

    try {

      const res = await candidateAPI.submitMock({
        id: mockId,
        answers
      })

      toast.success("Mock Submitted")

      navigate("/candidate/result", {
        state: {
          result: res.data.result,
          questions,
          answers
        }
      })

    } catch {

      toast.error("Submit failed")

    }

  }


  return (

    <DashboardLayout>

      <PageHeader title="Mock Test" description="Solve 25 interview questions" />

      <Card className="max-w-3xl mx-auto">

        <CardContent className="p-6">

          {!started ? (

            <div className="text-center">

              <Button onClick={startMock} disabled={loading}>

                {loading
                  ? <Loader2 className="animate-spin mr-2" />
                  : <Play className="mr-2" />
                }

                Start Mock Test

              </Button>

            </div>

          ) : (

            <div className="space-y-6">

              {/* ✅ TIMER UI */}

              <div className="flex justify-between items-center">

                <span className="font-semibold">
                  Question {current + 1} / {questions.length}
                </span>

                <span className="text-red-500 font-bold text-lg">
                  ⏱ {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
                </span>

              </div>


              <div className="border rounded-lg p-4">

                <h3 className="font-semibold text-lg">
                  {questions[current]?.title}
                </h3>

                <p className="text-gray-600 mt-2 mb-4">
                  {questions[current]?.description}
                </p>


                {/* OPTIONS */}

                <div className="space-y-2">

                  {questions[current]?.options?.map((opt: string, i: number) => {

                    const qid = questions[current]._id
                    const selected = answers[qid] === opt

                    return (

                      <button
                        key={i}
                        className={`w-full text-left p-2 rounded border ${selected ? "bg-blue-200 border-blue-500" : ""
                          }`}
                        onClick={() => selectOption(opt)}
                      >

                        {opt}

                      </button>

                    )

                  })}

                </div>

              </div>


              {/* NAVIGATION BUTTONS */}

              <div className="flex gap-2">

                <Button
                  variant="outline"
                  onClick={prevQuestion}
                  disabled={current === 0}
                >
                  Previous
                </Button>

                <Button
                  variant="outline"
                  onClick={nextQuestion}
                  disabled={current === questions.length - 1}
                >
                  Next
                </Button>

                <Button
                  onClick={submitMock}
                  className="ml-auto"
                >
                  Submit Test
                </Button>

              </div>

            </div>

          )}

        </CardContent>

      </Card>

    </DashboardLayout>

  )

}

export default CandidateMock