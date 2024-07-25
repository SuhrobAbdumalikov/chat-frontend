import {AuthInput, Button} from '@/components/common'
import {Image} from '@/components/common/image'
import {useState} from 'react'
import {Link} from 'react-router-dom'

export const LoginPage = () => {
  const [loginData, setLoginData] = useState({
    username: '',
    password: '',
  })

  return (
    <div className="flex items-center justify-center gap-20 w-full">
      <div className="w-[430px] bg-white shadow-auth-card py-10 px-7 rounded-lg mt-[100px]">
        <h3 className="font-bold text-3xl text-slate-800">Login</h3>
        <div className="flex items-center gap-1">
          <p>Doesn't have an account yet ?</p>
          <Link to="/sign-up" className="text-[#005FFF] underline font-semibold">
            Sign Up
          </Link>
        </div>
        <div className="flex flex-col items-start gap-7 w-full my-10">
          <AuthInput
            label="Username"
            placeholder="Enter you username"
            type="text"
            required
            onChange={e => setLoginData({...loginData, username: e.target.value})}
          />
          <AuthInput
            label="Password"
            placeholder="Enter you password"
            type="password"
            required
            onChange={e => setLoginData({...loginData, password: e.target.value})}
          />
        </div>
        <Button onClick={() => console.log(loginData, 'loginData')}>sign in</Button>
      </div>
      <div className="w-[700px] h-[500px] top-and-bottom-animation">
        <Image src="/images/login-img.png" alt="login image" width={700} height={500} />
      </div>
    </div>
  )
}
