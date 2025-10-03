import React from 'react';
import Header from './components/Header';
import ProfileCard from './components/ProfileCard';
import SkillsList from './components/SkillsList';
import Footer from './components/Footer';

export default function Home() {
  return (
    <div className="box">
      <div className="content">
          <Header title="My Profile" subtitle="Tadashi"/>

       
          <div className="card">
        
              <ProfileCard img="7416e991-927d-44c4-aa33-9103b943f978.jpg" h2="Tadashi Yamagami | 20 | Ambassador of HCDC"/>
         
        </div>
          <SkillsList class="font-bolder text-grey-300"/>
          <Footer />
      </div> 
    </div>
  );
}

