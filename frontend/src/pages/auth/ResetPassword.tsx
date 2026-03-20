import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Code2, Loader2 } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";

const ResetPassword = () => {

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!password || !confirm) {
      toast.error("Please fill all fields");
      return;
    }

    if (password !== confirm) {
      toast.error("Passwords don't match");
      return;
    }

    try {

      setLoading(true);

      await axios.post(
        "http://localhost:5000/users/reset-password",
        {
          email: localStorage.getItem("resetEmail"),
          password: password
        }
      );

      toast.success("Password reset successfully!");

      // resetEmail हटाओ
      localStorage.removeItem("resetEmail");

      // login page पर redirect
      navigate("/login");

    } catch (err) {

      toast.error(err.response?.data?.message || "Reset failed");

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
            <CardTitle>Reset Password</CardTitle>
            <CardDescription>Enter your new password</CardDescription>
          </CardHeader>

          <CardContent>

            <form onSubmit={handleSubmit} className="space-y-4">

              <div>
                <Label>New Password</Label>
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <div>
                <Label>Confirm Password</Label>
                <Input
                  type="password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                />
              </div>

              <Button type="submit" className="w-full" disabled={loading}>
                {loading && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
                Reset Password
              </Button>

            </form>

            <p className="text-center text-sm mt-4">
              <Link to="/login" className="text-primary">
                Back to Login
              </Link>
            </p>

          </CardContent>

        </Card>

      </div>

    </div>
  );
};

export default ResetPassword;