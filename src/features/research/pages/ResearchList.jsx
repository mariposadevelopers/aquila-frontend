import React, { useEffect, useState } from 'react'
import CreateResearchForm from '../components/form/CreateResearchForm';
import ResearchCard from '../components/ui/ResearchCard.jsx'
import Navbar from '../../../shared/components/Navbar.jsx';
import { useAuth } from '../../../shared/context/AuthContext.jsx'
import axios from 'axios';
import API_BASE_URL from '../../../config/apiConfig.js';
import { Tv, PlusIcon } from 'lucide-react';
const ResearchList = () => {
    const [researchs, setResearchs] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [loading, setLoading] = useState(true);
    const { isAuthenticated } = useAuth();

    const getResearchs = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/researchs`);
      setResearchs(response.data);
    } catch (error) {
      console.error("Error getting the researchs.", error);
    } finally {
      setLoading(false);
    }
  }


    useEffect(() => {
      getResearchs();
    }, []);
  return (
    <div data-theme="light" className='min-h-screen bg-slate-50'>
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
          <div>
            <h1 className='font-clash font-bold text-4xl text-slate-900'>Investigaciones</h1>
            <p className='text-slate-500 mt-1'>Explora mis investigaciones y libros.</p>
          </div>
          {isAuthenticated && (
            <button
              onClick={() => setIsModalOpen(true)}
              className="group bg-[#FF8800] hover:bg-[#e67a00] flex items-center text-white px-5 py-2.5 rounded-xl font-bold shadow-lg shadow-orange-200 transition-all active:scale-95"
            >
              <PlusIcon size={20} className="group-hover:rotate-90 transition-transform duration-300" />
              <span className='ml-2'>Crear nueva investigación</span>
            </button>
          )}

        </div>

        <CreateResearchForm
          isOpen={isModalOpen}
          onClose={() => { setIsModalOpen(false) }}
          onSuccess={() => {
            setIsModalOpen(false);
            getChannels();
          }}
        />

        <div className='mt-6'>
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 text-slate-400">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-orange-500 mb-4"></div>
              <p>Cargando investigaciones...</p>
            </div>
          ) : researchs.length > 0 ? (
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
              {researchs.map(research => (
                <ResearchCard
                  key={research._id}
                  researchId={research._id}
                  research = {research._id}
                  researchTitle={research.title}
                  researchUrl={research.url}
                  onSuccessfulDelete={() => {
                    getResearchs(); 
                  }}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-200">
              <Tv className="mx-auto text-slate-300 mb-4" size={48} />
              <h3 className="text-lg font-semibold text-slate-900">No hay investigaciones aún</h3>
              <p className="text-slate-500">Comienza creando tu primera investigación.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default ResearchList
