import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ApolloProvider } from '@apollo/client';
import { apolloClient } from './graphql/client';
import { AppProvider } from './context/AppContext';
import { HomePage, CharacterDetailPage, FavoritesPage, DeletedPage } from './pages';

function App() {
  return (
    <ApolloProvider client={apolloClient}>
      <AppProvider>
        <Router>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/character/:id" element={<CharacterDetailPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="/deleted" element={<DeletedPage />} />
          </Routes>
        </Router>
      </AppProvider>
    </ApolloProvider>
  );
}

export default App;
