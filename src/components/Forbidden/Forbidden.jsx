import React from 'react';
import * as LottieModule from 'lottie-react';
import { Link } from 'react-router';
import forbiddenAnimation from '../../assets/json/forbidden.json';

const Lottie = LottieModule.Lottie || LottieModule.default || LottieModule;

const Forbidden = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[75vh] px-4 text-center">
            <div className="w-44 h-44 flex items-center justify-center">
                <Lottie
                    animationData={forbiddenAnimation}
                    loop={false}
                    className="w-full h-full"
                />
            </div>

            <h1 className="text-2xl md:text-3xl font-bold text-[#c91c3c] mt-2">
                You Are Forbidden to Access This Page
            </h1>

            <p className="text-sm text-gray-500 mt-1.5">
                Please contact the administrator if you believe this is an error.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 mt-5">
                <Link
                    to="/"
                    className="btn bg-[#c4e369] hover:bg-[#b5d656] text-gray-900 border-none font-medium px-6"
                >
                    Go to Home
                </Link>
                <Link
                    to="/dashboard"
                    className="btn bg-[#063238] hover:bg-[#042327] text-white border-none font-medium px-6"
                >
                    Go to Dashboard
                </Link>
            </div>
        </div>
    );
};

export default Forbidden;