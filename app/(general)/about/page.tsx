// con el short cut 'mr' + tab se creo el metadata 

import { Metadata } from "next";

export const metadata : Metadata = {
 title: 'SEO Title',
 description: 'SEO Description',
 keywords: ['About Page', 'Kabir', 'Informacion']
};

export default function AboutPage(){
    return (
        <span className="text-7xl">About Page</span>
    )
}