import { Input, Eye, PrimaryButton } from '@/components';
import { useLogin } from '@/hooks';

export default function Login({ setHaveAcc }: { setHaveAcc: React.Dispatch<React.SetStateAction<boolean>>; }) {

    const { error, handleSubmit } = useLogin();

    return (
        <>
            <form className='flex flex-col items-center gap-12 w-full' onSubmit={(e) => handleSubmit(e)}>
                <div className="flex flex-col gap-6 w-full">

                    <Input
                        minLength={3} type='email' placeholder=' ' id="email" required={true} error={error.email} labelPlaceholder='Email' />

                    <Input
                        minLength={3} type='password' placeholder=' ' id="password" required={true} error={error.password} labelPlaceholder='Password'
                        Icon={Eye} />

                </div>
                <PrimaryButton size="small" type="submit">
                    Login
                </PrimaryButton>
                <span>Not a member? <span className='text-orange-600 cursor-pointer hover:underline' onClick={() => setHaveAcc(prev => !prev)}>Register</span> </span>

            </form>
        </>
    );
};