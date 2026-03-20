import { useEffect, useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { candidateAPI } from "@/services/api";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

const CandidateResult = () => {

  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {

    const fetchResult = async () => {

      try {

        const res = await candidateAPI.getMockResult()

        if (res.data.data.length > 0) {

          setResult(res.data.data[0])

        }

      } catch (err) {

        console.log("Result fetch error")

      }

      setLoading(false)

    }

    fetchResult()

  }, [])


  if (loading) {

    return (

      <DashboardLayout>

        <div className="flex justify-center items-center h-64">

          <Loader2 className="animate-spin" size={40} />

        </div>

      </DashboardLayout>

    )

  }


  return (

    <DashboardLayout>

      <PageHeader title="Mock Result" description="Your test performance" />

      {result && (

        <Card className="max-w-3xl mx-auto">

          <CardContent className="p-6 space-y-6">


            <div className="text-center">

              <h2 className="text-2xl font-bold">
                Score: {result.score}
              </h2>

              <p className="text-gray-500">
                Test Status: {result.status}
              </p>

            </div>


            <div className="grid grid-cols-3 gap-4 text-center">

              <div className="bg-green-100 p-4 rounded-lg">

                <h3 className="text-lg font-semibold text-green-700">
                  Correct
                </h3>

                <p className="text-xl font-bold">
                  {result.correct || 0}
                </p>

              </div>


              <div className="bg-red-100 p-4 rounded-lg">

                <h3 className="text-lg font-semibold text-red-700">
                  Wrong
                </h3>

                <p className="text-xl font-bold">
                  {result.wrong || 0}
                </p>

              </div>


              <div className="bg-blue-100 p-4 rounded-lg">

                <h3 className="text-lg font-semibold text-blue-700">
                  Total
                </h3>

                <p className="text-xl font-bold">
                  {result.total || 25}
                </p>

              </div>

            </div>


            <div>

              <h3 className="font-semibold mb-2">
                Performance
              </h3>

              <div className="w-full bg-gray-200 rounded-full h-4">

                <div
                  className="bg-green-500 h-4 rounded-full"
                  style={{
                    width: `${result.percentage || 0}%`
                  }}
                />

              </div>

              <p className="text-sm text-gray-600 mt-2">

                {result.percentage || 0}% Score

              </p>

            </div>


          </CardContent>

        </Card>

      )}

    </DashboardLayout>

  )

}

export default CandidateResult