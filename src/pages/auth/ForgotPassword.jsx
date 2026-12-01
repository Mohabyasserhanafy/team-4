import { FiMail, FiKey, FiSend, FiArrowRight, FiArrowLeft } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    navigate("/reset-password");
  };

  return (
    <div className="min-h-screen w-full bg-[#020618] flex justify-center overflow-y-auto">
      <div className="w-full max-w-384 px-6 py-35.25 flex justify-center">
        <div className="w-full max-w-140 mx-auto">

        
          <div className="flex justify-center">
            <div className="flex items-center gap-2 bg-[#1E293B] border border-[#334155] text-[#93C5FD] text-[14px] font-semibold px-4 py-1.5 rounded-full">
              <FiKey /> Password Recovery
            </div>
          </div>

        
          <h1 className="text-white text-[36px] font-extrabold text-center mt-5 leading-tight">Reset your password</h1>
          <p className="text-[#94A3B8] text-[16px] text-center mt-3 leading-relaxed">
            Forgot your password? Enter your email address and we will send you a 6-digit verification code to reset it.
          </p>

        
          <div className="bg-[#0F172A] border border-[#1E293B] rounded-[20px] px-7 py-7 mt-7">
            <form onSubmit={handleSubmit} className="space-y-4.5">
              <div>
                <label className="text-white text-[13px] font-bold tracking-wide">REGISTERED EMAIL</label>
                <div className="relative mt-2">
                  <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="example@example.com"
                    className="w-full h-13 bg-[#1E293B] border border-[#334155] rounded-[12px] pl-11 text-white placeholder:text-[#94A3B8] outline-none focus:border-[#93C5FD]"
                  />
                </div>
              </div>

              <button type="button" onClick={()=>navigate("/reset-password")} className="w-full h-13 bg-white text-black font-semibold rounded-[12px] flex items-center justify-center gap-2 hover:bg-preview">
                <FiSend /> Send Verification Code <FiArrowRight />
              </button>
            </form>

            <Link to="/ResetPassword" className="flex items-center justify-center gap-1 text-[#94A3B8] text-[13px] mt-5 hover:text-white">
              <FiArrowLeft /> Back to Sign In
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}