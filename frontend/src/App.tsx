import React from 'react';
import PropertyComparisonTable from './components/PropertyInfo';
import SearchBar from './components/SearchBar';
import { usePropertySearch } from './hooks/usePropertySearch';
import Footer from './components/Footer';
import Header from './components/Header';

const App: React.FC = () => {
  const { loading, apiResponse, search } = usePropertySearch();

  return (
    <div className="flex flex-col items-center justify-start bg-blue-50 h-screen py-8">
      <Header />
      <div className="w-full max-w-4xl flex flex-col items-center">
        <SearchBar onSearch={search} loading={loading} />

        <main className="w-full mt-10 flex justify-center">
          {apiResponse && (
            <PropertyComparisonTable apiResponse={apiResponse} />
          )}

          {!apiResponse && !loading && (
            <div className="mt-20 text-slate-400 text-center">
              <div className="text-6xl mb-4">🏠</div>
              <p>Enter an address above to start your search</p>
            </div>
          )}
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default App;

