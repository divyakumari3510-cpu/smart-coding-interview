import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Code2, Loader2 } from "lucide-react";
import { authAPI } from "@/services/api";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      toast.error("Please enter email");
      return;
    }

    setLoading(true);

    try {

      await authAPI.forgotPassword({ email });

      // 🔥 IMPORTANT: email save for reset password
      localStorage.setItem("resetEmail", email);

      toast.success("OTP sent to your email");

      navigate("/verify-otp", { state: { email } });

    } catch (err) {

      toast.error(err.response?.data?.message || "Failed to send OTP");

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
            <CardTitle>Forgot password</CardTitle>
            <CardDescription>Enter your email to receive a reset OTP</CardDescription>
          </CardHeader>

          <CardContent>

            <form onSubmit={handleSubmit} className="space-y-4">

              <div>
                <Label>Email</Label>
                <Input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <Button type="submit" className="w-full" disabled={loading}>
                {loading && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
                Send OTP
              </Button>

            </form>

            <p className="text-center text-sm mt-4">
              <Link to="/login" className="text-primary">
                Back to login
              </Link>
            </p>

          </CardContent>
        </Card>

      </div>
    </div>
  );
};

export default ForgotPassword;