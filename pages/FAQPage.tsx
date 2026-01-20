
import React, { useState } from 'react';
import { FAQ_DATA } from '../constants';
import type { FAQItem } from '../types';

const FaqItemComponent: React.FC<{ item: FAQItem; isOpen: boolean; onClick: () => void }> = ({ item, isOpen, onClick }) => {
    return (
        <div className="border-b border-gray-200">
            <button
                onClick={onClick}
                className="w-full text-left py-4 px-6 focus:outline-none"
            >
                <div className="flex justify-between items-center">
                    <h4 className="text-lg font-semibold text-brand-dark">{item.question}</h4>
                    <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                        <svg className="w-6 h-6 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </span>
                </div>
            </button>
            <div className={`overflow-hidden transition-max-height duration-500 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
                <p className="p-6 pt-0 text-gray-600 leading-relaxed">
                    {item.answer}
                </p>
            </div>
        </div>
    );
};


const FAQPage: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const handleToggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold text-brand-blue">Câu hỏi thường gặp (FAQ)</h1>
                <p className="text-lg text-gray-600 mt-2">Tìm câu trả lời cho những thắc mắc phổ biến nhất về tuyển sinh.</p>
            </div>
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                {FAQ_DATA.map((item, index) => (
                    <FaqItemComponent
                        key={index}
                        item={item}
                        isOpen={openIndex === index}
                        onClick={() => handleToggle(index)}
                    />
                ))}
            </div>
        </div>
    );
};

export default FAQPage;
