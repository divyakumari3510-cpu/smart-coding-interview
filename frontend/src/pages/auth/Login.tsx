import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Code2, Loader2 } from "lucide-react";
import { toast } from "sonner";

const Login = () => {

  const navigate = useNavigate(); // 🔥 important

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!email || !password) {
      toast.error("Please fill all fields");
      return;
    }

    try {

      setLoading(true);

      const res = await axios.post(
        "http://localhost:5000/users/login",
        { email, password }
      );

      if (res.data.success) {

        const { token, user } = res.data;

        // save login data
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));

        toast.success("Login successful");

        // 🔥 ROLE BASED REDIRECT
        if (user.role === "admin") {
          navigate("/admin/dashboard");
        }
        else if (user.role === "company") {
          navigate("/company/dashboard");
        }
        else {
          navigate("/candidate/dashboard");
        }

      }

    } catch (err) {

      toast.error(err.response?.data?.message || "Login failed");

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
            <CardTitle>Welcome back</CardTitle>
            <CardDescription>Sign in to your account</CardDescription>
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

              <div>
                <Label>Password</Label>
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <div className="flex justify-end">
                <Link to="/forgot-password" className="text-xs text-primary">
                  Forgot password?
                </Link>
              </div>

              <Button type="submit" className="w-full" disabled={loading}>
                {loading && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
                Sign In
              </Button>

            </form>

            <p className="text-center text-sm mt-4">
              Don't have an account?{" "}
              <Link to="/register" className="text-primary">
                Sign up
              </Link>
            </p>

          </CardContent>

        </Card>

      </div>

    </div>
  );
};

export default Login;