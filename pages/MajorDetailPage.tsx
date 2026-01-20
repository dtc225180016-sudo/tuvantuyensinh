
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { MAJORS_DATA } from '../constants';

const DetailSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="mb-6">
        <h3 className="text-xl font-bold text-brand-blue border-b-2 border-brand-gold pb-2 mb-3">{title}</h3>
        <div className="text-gray-700 leading-relaxed">{children}</div>
    </div>
);

const MajorDetailPage: React.FC = () => {
    const { majorId } = useParams<{ majorId: string }>();
    const major = MAJORS_DATA.find(m => m.id === majorId);

    if (!major) {
        return (
            <div className="text-center py-10 bg-white rounded-lg shadow-md">
                <h2 className="text-2xl font-bold text-red-600">Không tìm thấy ngành học</h2>
                <p className="text-gray-600 mt-4">Ngành học bạn đang tìm kiếm không tồn tại. Vui lòng quay lại trang danh sách.</p>
                <Link to="/majors" className="mt-6 inline-block bg-brand-blue text-white font-bold py-2 px-6 rounded-lg hover:bg-blue-900 transition-colors">
                    Quay lại
                </Link>
            </div>
        );
    }

    return (
        <div className="bg-white p-8 rounded-lg shadow-xl">
            <div className="mb-6">
                <h1 className="text-4xl font-extrabold text-brand-dark">{major.name}</h1>
                <p className="text-lg text-gray-500 mt-1">{major.code} | {major.faculty}</p>
            </div>

            <DetailSection title="Mô tả tổng quan">
                <p>{major.description}</p>
            </DetailSection>

            <DetailSection title="Mục tiêu đào tạo">
                <p>{major.trainingGoals}</p>
            </DetailSection>

            <DetailSection title="Chương trình học & Học phần chính">
                <ul className="list-disc list-inside space-y-1">
                    {major.curriculum.map((item, index) => <li key={index}>{item}</li>)}
                </ul>
            </DetailSection>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <DetailSection title="Tổ hợp xét tuyển & Chỉ tiêu">
                    <ul className="space-y-1">
                        {major.admissionCombinations.map((item, index) => (
                            <li key={index}><strong>{item.combination}:</strong> {item.quota} chỉ tiêu</li>
                        ))}
                    </ul>
                </DetailSection>
                <DetailSection title="Điểm chuẩn các năm">
                    <ul className="space-y-1">
                        {major.admissionScores.map((item, index) => (
                            <li key={index}><strong>Năm {item.year}:</strong> {item.score} điểm</li>
                        ))}
                    </ul>
                </DetailSection>
            </div>

            <DetailSection title="Cơ hội việc làm">
                <ul className="list-disc list-inside space-y-1">
                    {major.jobOpportunities.map((item, index) => <li key={index}>{item}</li>)}
                </ul>
            </DetailSection>

            <DetailSection title="Học phí & Học bổng">
                <p><strong>Học phí:</strong> {major.tuition}</p>
                <p><strong>Học bổng:</strong> {major.scholarships}</p>
            </DetailSection>

            <DetailSection title="Cố vấn học tập">
                <p>{major.academicAdvisor}</p>
            </DetailSection>

            <div className="text-center mt-8">
                <Link to="/majors" className="bg-brand-blue text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-900 transition-colors">
                    &larr; Quay lại danh sách ngành
                </Link>
            </div>
        </div>
    );
};

export default MajorDetailPage;
