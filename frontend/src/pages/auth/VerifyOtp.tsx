import { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Code2, Loader2 } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";

const VerifyOtp = () => {

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email;

  // ✅ redirect safely
  useEffect(() => {
    if (!email) {
      navigate("/forgot-password");
    }
  }, [email, navigate]);

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!otp) {
      toast.error("Please enter OTP");
      return;
    }

    try {

      setLoading(true);

      const res = await axios.post(
        "http://localhost:5000/users/verify-otp",
        {
          otp: otp
        }
      );

      if (res.data.success) {

        toast.success("OTP verified successfully");

        navigate("/reset-password", {
          state: { email }
        });

      }

    } catch (err) {

      toast.error(err.response?.data?.message || "Invalid OTP");

    } finally {

      setLoading(false);

    }

  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">

      <div className="w-full max-w-md">

        <div className="flex items-center justify-center gap-2 mb-8">
          <Code2 className="h-8 w-8 text-primary" />
          <span className="text-2xl font-bold">SmartCode</span>
        </div>

        <Card>

          <CardHeader className="text-center">
            <CardTitle>Verify OTP</CardTitle>
            <CardDescription>
              Enter the OTP sent to <b>{email}</b>
            </CardDescription>
          </CardHeader>

          <CardContent>

            <form onSubmit={handleSubmit} className="space-y-4">

              <div>
                <Label>OTP Code</Label>

                <Input
                  type="text"
                  placeholder="123456"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="text-center text-lg tracking-widest"
                />

              </div>

              <Button type="submit" className="w-full" disabled={loading}>

                {loading && <Loader2 className="h-4 w-4 animate-spin mr-2" />}

                Verify OTP

              </Button>

            </form>

            <p className="text-center text-sm mt-4">
              <Link to="/login">Back to Login</Link>
            </p>

          </CardContent>

        </Card>

      </div>

    </div>
  );
};

export default VerifyOtp;