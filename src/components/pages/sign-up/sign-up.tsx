import {AuthInput, Button, Select} from '@/components/common'
import {Image} from '@/components/common/image'
import {Link} from 'react-router-dom'
import {GenderData} from './data'
import {useState} from 'react'

export const SignUpPage = () => {
  const [signUpData, setSignUpData] = useState({
    fullName: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    gender: '',
  })

  return (
    <div className="flex items-center justify-center gap-5 w-full">
      <div className="w-[700px] bg-white shadow-auth-card py-10 px-7 rounded-lg mt-[40px]">
        <h3 className="font-bold text-3xl text-slate-800">Sign Up</h3>
        <div className="flex items-center gap-1">
          <p>Already have account ?</p>
          <Link to="/login" className="text-[#005FFF] underline font-semibold">
            Login
          </Link>
        </div>
        <div className="flex flex-col items-start gap-5 w-full my-6">
          <div className="flex items-center gap-5 w-full">
            <AuthInput
              label="Full Name"
              placeholder="Enter your full name"
              type="text"
              required
              onChange={e => setSignUpData({...signUpData, fullName: e.target.value})}
            />
            <AuthInput
              label="Username"
              placeholder="Enter your username"
              type="text"
              required
              onChange={e => setSignUpData({...signUpData, username: e.target.value})}
            />
          </div>
          <div className="flex items-center gap-5 w-full">
            <AuthInput
              label="Email"
              placeholder="Enter your email"
              type="email"
              required
              onChange={e => setSignUpData({...signUpData, email: e.target.value})}
            />
            <Select
              label="Select Gender"
              placeholder="Select your gender"
              required
              selectItems={GenderData}
              triggerClassName="py-[25px]"
              onValueChange={e => setSignUpData({...signUpData, gender: e})}
            />
          </div>
          <div className="flex items-center gap-5 w-full">
            <AuthInput
              label="Password"
              placeholder="Enter your password"
              type="password"
              required
              onChange={e => setSignUpData({...signUpData, password: e.target.value})}
            />
            <AuthInput
              label="Confirm Password"
              placeholder="Enter your password again"
              type="password"
              required
              onChange={e => setSignUpData({...signUpData, confirmPassword: e.target.value})}
            />
          </div>
        </div>
        <Button onClick={() => console.log(signUpData, 'signUpData')}>sign up</Button>
      </div>
      <div className="w-[720px] h-[700px] top-and-bottom-animation mt-5">
        <Image src="/public/images/sign-up-img.png" alt="login image" className="h-full" width={700} height={500} />
      </div>
    </div>
  )
}
