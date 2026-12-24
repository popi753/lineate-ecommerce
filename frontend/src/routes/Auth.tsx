import { useState } from 'react'
import { Register } from '@/components'

export default function Auth() {
    const [haveAcc, setHaveAcc] = useState<boolean>(false);

    return (
        <>
            <div className="w-full flex flex-col items-center gap-4">
                <h1 className='text-2xl font-bold'>{haveAcc ?
                    "Login"
                    : "Registration"}</h1>

                <div className='flex flex-col  gap-12 w-96'>
                    
                    {haveAcc ?
                        <>Login</>
                        : <Register setHaveAcc={setHaveAcc} />}
                </div>
            </div>
        </>
    );
};
