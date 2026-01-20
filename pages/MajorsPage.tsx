
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { MAJORS_DATA } from '../constants';
import type { Major } from '../types';

const MajorCard: React.FC<{ major: Major }> = ({ major }) => (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 p-6 flex flex-col">
        <h3 className="text-xl font-bold text-brand-blue">{major.name}</h3>
        <p className="text-sm text-gray-500 mb-2">{major.code} | {major.faculty}</p>
        <p className="text-gray-600 flex-grow mb-4">{major.description.substring(0, 100)}...</p>
        <div className="mt-auto">
            <Link to={`/majors/${major.id}`} className="text-brand-blue font-semibold hover:underline">
                Xem chi tiết &rarr;
            </Link>
        </div>
    </div>
);


const MajorsPage: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedFaculty, setSelectedFaculty] = useState('all');
    
    const faculties = useMemo(() => ['all', ...Array.from(new Set(MAJORS_DATA.map(m => m.faculty)))], []);

    const filteredMajors = useMemo(() => {
        return MAJORS_DATA.filter(major => {
            const matchesSearch = major.name.toLowerCase().includes(searchTerm.toLowerCase()) || major.code.includes(searchTerm);
            const matchesFaculty = selectedFaculty === 'all' || major.faculty === selectedFaculty;
            return matchesSearch && matchesFaculty;
        });
    }, [searchTerm, selectedFaculty]);

    return (
        <div>
            <div className="bg-white p-6 rounded-lg shadow-md mb-8">
                <h1 className="text-3xl font-bold text-brand-dark mb-4">Danh sách Ngành học</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                        type="text"
                        placeholder="Tìm kiếm theo tên hoặc mã ngành..."
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        className="p-3 border rounded-lg focus:ring-2 focus:ring-brand-blue focus:outline-none w-full"
                    />
                    <select
                        value={selectedFaculty}
                        onChange={e => setSelectedFaculty(e.target.value)}
                        className="p-3 border rounded-lg focus:ring-2 focus:ring-brand-blue focus:outline-none w-full bg-white"
                    >
                        {faculties.map(faculty => (
                            <option key={faculty} value={faculty}>
                                {faculty === 'all' ? 'Tất cả các khoa' : faculty}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {filteredMajors.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredMajors.map(major => (
                        <MajorCard key={major.id} major={major} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-10 bg-white rounded-lg shadow-md">
                    <p className="text-gray-600 text-lg">Không tìm thấy ngành học nào phù hợp.</p>
                </div>
            )}
        </div>
    );
};

export default MajorsPage;
