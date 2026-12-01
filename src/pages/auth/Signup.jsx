import { FiUser, FiMail, FiLock, FiEye, FiUserPlus, FiStar } from "react-icons/fi";
import { FaGoogle, FaGithub } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Signup() {
  return (
    <div className="min-h-screen w-full bg-[#020618] flex justify-center overflow-y-auto">
      <div className="w-full max-w-380 px-6 py-10 flex justify-center">
        <div className="w-full max-w-140 mx-auto">

        
          <div className="flex justify-center">
            <div className="flex items-center gap-2 bg-[#1E293B] border border-[#334155] text-[#93C5FD] text-[14px] font-semibold px-4 py-1.5 rounded-full">
              <FiStar /> Free Vault Account
            </div>
          </div>

        
          <h1 className="text-white text-[36px] font-extrabold text-center mt-5 leading-tight">Create your account</h1>
          <p className="text-[#94A3B8] text-[16px] text-center mt-3 leading-relaxed">
            Join LinkVault to store, tag, and organize all your essential bookmarks in one secure vault.
          </p>

        
          <div className="bg-[#0F172A] border border-[#1E293B] rounded-[20px] px-7 py-7 mt-7">
            <form className="space-y-4.5">
              <div>
                <label className="text-white text-[13px] font-bold tracking-wide">FULL NAME</label>
                <div className="relative mt-2">
                  <FiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
                  <input placeholder="Sarah Connor" className="w-full h-13 bg-[#1E293B] border border-[#334155] rounded-[12px] pl-11 text-white placeholder:text-[#94A3B8] outline-none focus:border-[#93C5FD]" />
                </div>
              </div>

              <div>
                <label className="text-white text-[13px] font-bold tracking-wide">EMAIL ADDRESS</label>
                <div className="relative mt-2">
                  <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
                  <input placeholder="you@domain.com" className="w-full h-13 bg-[#1E293B] border border-[#334155] rounded-[12px] pl-11 text-white placeholder:text-[#94A3B8] outline-none focus:border-[#93C5FD]" />
                </div>
              </div>

              <div>
                <label className="text-white text-[13px] font-bold tracking-wide">PASSWORD</label>
                <div className="relative mt-2">
                  <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
                  <input type="password" placeholder="At least 8 characters" className="w-full h-13 bg-[#1E293B] border border-[#334155] rounded-[12px] pl-11 pr-11 text-white placeholder:text-[#94A3B8] outline-none focus:border-[#93C5FD]" />
                  <FiEye className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white cursor-pointer" />
                </div>
              </div>

              <div>
                <label className="text-white text-[13px] font-bold tracking-wide">CONFIRM PASSWORD</label>
                <div className="relative mt-2">
                  <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
                  <input type="password" placeholder="Repeat your password" className="w-full h-13 bg-[#1E293B] border border-[#334155] rounded-[12px] pl-11 pr-11 text-white placeholder:text-[#94A3B8] outline-none focus:border-[#93C5FD]" />
                  <FiEye className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white cursor-pointer" />
                </div>
              </div>

              <label className="flex items-start gap-2 text-[14px] text-[#CBD5E1] cursor-pointer">
                <input type="checkbox" className="w-4.5 h-4.5 mt-0.5 accent-white shrink-0" />
                <span>I agree to LinkVault's <span className="text-white underline font-medium">Terms of Service</span> and <span className="text-white underline font-medium">Privacy Policy.</span></span>
              </label>

              <button type="submit" className="w-full h-13 bg-white text-black font-semibold rounded-[12px] flex items-center justify-center gap-2 hover:bg-preview">
                <FiUserPlus /> Create Account
              </button>
            </form>

            <p className="text-center text-[#64748B] text-[13px] my-5 tracking-wide">OR SIGN UP WITH</p>

            <div className="grid grid-cols-2 gap-3">
              <button className="h-12 bg-[#1E293B] rounded-[12px] text-white text-[14px] flex items-center justify-center gap-2">
                <FaGoogle className="text-[#EA4335]" /> Google
              </button>
              <button className="h-12 bg-[#1E293B] rounded-[12px] text-white text-[14px] flex items-center justify-center gap-2">
                <FaGithub /> GitHub
              </button>
            </div>

            <p className="text-center text-[#94A3B8] text-[14px] mt-6">
              Already have an account? <Link to="/login" className="font-bold text-white">Sign In →</Link>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}