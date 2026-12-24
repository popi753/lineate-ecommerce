import { useRegister } from '@/hooks';
import { Input, Eye, PrimaryButton } from "@/components";

export default function Register({ setHaveAcc }: { setHaveAcc: React.Dispatch<React.SetStateAction<boolean>>; }) {

    const { error, handleSubmit } = useRegister();

    return (
        <>
            <form className='flex flex-col items-center gap-12 w-full' onSubmit={(e) => handleSubmit(e)}>
                <div className="flex flex-col gap-6 w-full">

                    <Input
                        minLength={3}
                        type='text' placeholder=' ' id="username" required={true} error={error.username} labelPlaceholder='Username' />

                    <Input
                        minLength={3} type='email' placeholder=' ' id="email" required={true} error={error.email} labelPlaceholder='Email' />

                    <Input
                        minLength={3} type='password' placeholder=' ' id="password" required={true} error={error.password} labelPlaceholder='Password' Icon={Eye} />

                    <Input
                        minLength={3} type='password' placeholder=' ' id="password_confirmation" required={true} error={(error.password || error.password_confirmation)} labelPlaceholder='Confirm Password' Icon={Eye} />

                </div>
                <PrimaryButton size="small" type="submit">
                    Register
                </PrimaryButton>
                <span >Already member? <span className='text-orange-600 cursor-pointer hover:underline' onClick={() => setHaveAcc(prev => !prev)}>Log in</span> </span>
            </form>
        </>
    )
}