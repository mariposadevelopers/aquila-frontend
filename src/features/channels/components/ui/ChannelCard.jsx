import React from 'react';
import { Youtube, Pencil, Trash, ExternalLink } from 'lucide-react';
import { useAuth } from '../../../../shared/context/AuthContext';
import toast from 'react-hot-toast';
import axios from 'axios';
import API_BASE_URL from '../../../../config/apiConfig';
const ChannelCard = ({ channelId, channelName, channelUrl, channelDescription, onSuccessfulDelete }) => {
    const { isAuthenticated } = useAuth();
    const handleDeleteChannel = async () => {
        try {
            const response = await axios.delete(`${API_BASE_URL}/api/channels/${channelId}`)
            if (response) {
                toast.success("Canal eliminado correctamente");
                onSuccessfulDelete(); 
            }
        } catch (err) {
            toast.error("Ocurrió un error. Intente de nuevo más tarde.");
            console.log(err);
            return;
        }
    }

    return (
        <div className="group relative bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden">

            <div className="absolute top-0 left-0 w-full h-1 bg-red-500"></div>

            <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-red-50 rounded-lg">
                    <Youtube className="text-red-600" size={24} />
                </div>

                {isAuthenticated && (
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors">
                            <Trash onClick={handleDeleteChannel} size={18} />
                        </button>
                    </div>
                )}
            </div>

            <div className="flex-grow">
                <h3 className="font-clash font-bold text-lg text-slate-900 line-clamp-1">
                    {channelName}
                </h3>
                <p className="text-sm text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                    {channelDescription}
                </p>
            </div>

            <div className="mt-6">
                <a
                    href={channelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-full gap-2 py-2.5 px-4 bg-slate-900 text-white text-sm font-semibold rounded-xl hover:bg-slate-800 transition-colors"
                >
                    Ir al canal
                    <ExternalLink size={14} />
                </a>
            </div>
        </div>
    );
};

export default ChannelCard;