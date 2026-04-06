import React from 'react';
import { FaQuoteLeft } from 'react-icons/fa';

const ReviewsCard = ({ review }) => {
    const { userName, review: testimonial, user_photoURL } = review;
    return (
        <div className="card w-full max-w-md bg-base-100 shadow-xl border border-gray-100 rounded-[2rem] p-8">
            <div className="card-body p-0">
                {/* Quote Icon */}
                <div className="text-cyan-100 mb-4">
                    <FaQuoteLeft size={30} />
                </div>

                {/* Testimonial Text */}
                <p className="  mb-4">
                    {testimonial}
                </p>

                {/* Divider */}
                <div className="border-t border-dashed border-gray-300 mb-6 w-full"></div>

                {/* Author Section */}
                <div className="flex items-center gap-4">
                    <div className="avatar">
                        <div className="w-14 rounded-full bg-[#004246]">
                            {/* If you have an image, replace the div with <img src="..." /> */}
                            <img src={user_photoURL} alt="" />
                        </div>
                    </div>
                    <div>
                        <h3 className="font-bold text-xl text-[#004246]">{userName}</h3>
                        <p className="text-gray-500 text-sm font-medium">Senior Product Designer</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ReviewsCard;