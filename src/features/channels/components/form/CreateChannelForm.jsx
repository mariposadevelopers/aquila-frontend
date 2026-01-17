import React, { useState } from 'react'
import axios from 'axios';
import toast from 'react-hot-toast';
import API_BASE_URL from '../../../../config/apiConfig';
const CreateChannelForm = ({ isOpen, onClose, onSuccess }) => {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [url, setUrl] = useState("");
    if (!isOpen) return null;
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!name || !description || !url) {
            toast.error("Verifique los datos e intente de nuevo.");
            return;
        }
        try {
            const response = await axios.post(`${API_BASE_URL}/api/channels`,
                { name, description, url },
                { withCredentials: true });
            toast.success("Canal creado con éxito.");
            setName('');
            setDescription('');
            setUrl(''); 
            onSuccess();
        } catch (err) {
            console.log(err);
        }
    };
    return (
        <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
            <div
                className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            ></div>

            <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
                <div className="relative transform overflow-hidden rounded-2xl bg-white text-left shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-lg">

                    <div className="bg-white px-6 pb-6 pt-7">
                        <div className="mb-5">
                            <h3 className="text-xl font-bold leading-6 text-gray-900" id="modal-title">
                                Crear nuevo canal
                            </h3>
                            <p className="text-sm text-gray-500 mt-1">Comparte tu contenido con la comunidad.</p>
                        </div>

                        <form onSubmit={handleSubmit} className='space-y-5'>
                            <div>
                                <label className='block text-sm font-bold text-gray-700 mb-1.5'>
                                    Nombre del canal
                                </label>
                                <input type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder='Ej. Senderos de ciencia'
                                    className='w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 transition-all'
                                />
                            </div>

                            <div>
                                <label className='block text-sm font-bold text-gray-700 mb-1.5'>
                                    Descripción
                                </label>
                                <textarea
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder='¿De qué trata este canal?'
                                    className='w-full px-4 py-2.5 h-28 rounded-xl border border-slate-200 outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 transition-all resize-none'
                                />
                            </div>

                            <div>
                                <label className='block text-sm font-bold text-gray-700 mb-1.5'>
                                    URL de YouTube
                                </label>
                                <input type="url"
                                    value={url}
                                    onChange={(e) => setUrl(e.target.value)}
                                    placeholder='https://youtube.com/@...'
                                    className='w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 transition-all'
                                />
                                <span className="text-[11px] text-gray-400 mt-1 block">Pega el enlace directo a tu canal principal.</span>
                            </div>
                            <div className="bg-gray-50 px-6 py-4 sm:flex sm:flex-row-reverse gap-3">
                                <button
                                    type="submit"
                                    className="inline-flex w-full justify-center rounded-xl bg-orange-600 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-orange-200 hover:bg-orange-700 transition-all active:scale-95 sm:w-auto"
                                >
                                    Crear canal
                                </button>
                                <button
                                    onClick={onClose}
                                    type="button"
                                    className="mt-3 inline-flex w-full justify-center rounded-xl bg-white px-6 py-2.5 text-sm font-semibold text-gray-700 ring-1 ring-inset ring-slate-200 hover:bg-gray-50 transition-all sm:mt-0 sm:w-auto"
                                >
                                    Cancelar
                                </button>
                            </div>
                        </form>
                    </div>


                </div>
            </div>
        </div>
    )
}

export default CreateChannelForm