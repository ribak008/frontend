import { Metadata } from "next";

export const metadata: Metadata = {
 title: 'Pricing page',
 description: 'Pagina de precios de mis servicios',
 keywords: ['pricing page', 'precios']
};


export default function PricingPage(){
    return (
        <>
        <span className="text-7xl">Pricing Page</span>
        </>
    )
}