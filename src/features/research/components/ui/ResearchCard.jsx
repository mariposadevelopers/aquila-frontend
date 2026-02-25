import React from 'react';
import { BookOpen, Trash, ExternalLink } from 'lucide-react';
import { useAuth } from '../../../../shared/context/AuthContext.jsx';
import axios from 'axios';
import toast from 'react-hot-toast';
import API_BASE_URL from '../../../../config/apiConfig';

const ResearchCard = ({ researchTitle, researchUrl, researchId }) => {
    const { isAuthenticated } = useAuth();

    const handleDeleteResearch = async (e) => {
        e.preventDefault();
        e.stopPropagation();
        try {
            const response = await axios.delete(`${API_BASE_URL}/api/researchs/${researchId}`);
            if (response) {
                toast.success("Investigación eliminada correctamente");
            }
        } catch (err) {
            toast.error("Ocurrió un error. Intente de nuevo más tarde.");
            console.error(err);
        }
    };

    return (
        <div className="group relative bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden h-full">
            
            <div className="absolute top-0 left-0 w-full h-1 bg-slate-900"></div>

            <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-slate-50 rounded-lg">
                    <BookOpen className="text-slate-900" size={24} />
                </div>

                {isAuthenticated && (
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                            onClick={handleDeleteResearch}
                            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                            title="Eliminar investigación"
                        >
                            <Trash size={18} />
                        </button>
                    </div>
                )}
            </div>

            <div className="flex-grow">
                <h3 className="font-clash font-bold text-lg text-slate-900 line-clamp-3 leading-tight">
                    {researchTitle}
                </h3>
            </div>

            <div className="mt-6">
                <a
                    href={researchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-full gap-2 py-2.5 px-4 bg-slate-100 text-slate-900 text-sm font-bold rounded-xl hover:bg-slate-900 hover:text-white transition-all duration-300"
                >
                    Ver investigación
                    <ExternalLink size={14} />
                </a>
            </div>
        </div>
    );
};

export default ResearchCard;