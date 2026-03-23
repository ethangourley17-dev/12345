import React from 'react';
import { ReportData } from '../../lib/roofing/types';

interface ReportViewProps {
  data: ReportData;
}

const ReportView: React.FC<ReportViewProps> = ({ data }) => {
  const { location, results, image_url } = data;

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-[80px] -mr-20 -mt-20" />
        <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-white heading-font mb-2">Roof Measurement Report</h1>
            <p className="text-xl text-slate-300 mb-4">{location.address}</p>
            <div className="flex flex-wrap gap-4">
              <div className="bg-slate-950 px-4 py-2 rounded-lg border border-slate-800">
                <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Total Area</p>
                <p className="text-lg font-bold text-white">{results.grand_total_squares.toFixed(2)} Squares</p>
              </div>
              <div className="bg-slate-950 px-4 py-2 rounded-lg border border-slate-800">
                <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Est. Cost</p>
                <p className="text-lg font-bold text-green-400">${results.grand_total_cost.toLocaleString()}</p>
              </div>
              <div className="bg-slate-950 px-4 py-2 rounded-lg border border-slate-800">
                 <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Damage Risk</p>
                 <p className={`text-lg font-bold ${
                   results.damage_assessment.category === 'Severe Damage' ? 'text-red-500' :
                   results.damage_assessment.category === 'Minor Damage' ? 'text-yellow-500' : 'text-green-500'
                 }`}>{results.damage_assessment.category}</p>
              </div>
            </div>
          </div>
          <div className="w-full md:w-1/3 aspect-video bg-slate-950 rounded-xl overflow-hidden border border-slate-800 relative">
             {image_url ? (
               <img src={image_url} alt="Satellite View" className="w-full h-full object-cover" />
             ) : (
               <div className="w-full h-full flex items-center justify-center text-slate-600 bg-slate-900">
                 No Satellite Image
               </div>
             )}
          </div>
        </div>
      </div>

      {/* Structure Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-xl">
           <h3 className="text-xl font-bold text-white mb-6">Structure Breakdown</h3>
           <div className="space-y-4">
             {results.structure_results.map((struct, idx) => (
               <div key={idx} className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                 <div className="flex justify-between items-center mb-2">
                   <h4 className="font-bold text-slate-200">{struct.name}</h4>
                   <span className="text-xs bg-indigo-900/50 text-indigo-300 px-2 py-1 rounded">Pitch: {struct.dimensions.pitch}°</span>
                 </div>
                 <div className="grid grid-cols-2 gap-4 text-sm">
                   <div>
                     <p className="text-slate-500">Area</p>
                     <p className="text-white font-medium">{Math.round(struct.dimensions.area_sqft)} sqft</p>
                   </div>
                   <div>
                     <p className="text-slate-500">Cost</p>
                     <p className="text-green-400 font-medium">${struct.estimates.total_cost.toLocaleString()}</p>
                   </div>
                 </div>
               </div>
             ))}
           </div>
        </div>

        {/* Cost Analysis */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-xl">
          <h3 className="text-xl font-bold text-white mb-6">Cost Breakdown</h3>
          <div className="space-y-6">
            <div className="flex justify-between items-center pb-4 border-b border-slate-800">
               <span className="text-slate-400">Removal & Disposal</span>
               <span className="text-white font-bold">
                 ${results.structure_results.reduce((acc, curr) => acc + curr.estimates.removal_cost, 0).toLocaleString()}
               </span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-slate-800">
               <span className="text-slate-400">Materials (40%)</span>
               <span className="text-white font-bold">
                 ${results.structure_results.reduce((acc, curr) => acc + curr.estimates.material_cost, 0).toLocaleString()}
               </span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-slate-800">
               <span className="text-slate-400">Labor (60%)</span>
               <span className="text-white font-bold">
                 ${results.structure_results.reduce((acc, curr) => acc + curr.estimates.labor_cost, 0).toLocaleString()}
               </span>
            </div>
            <div className="flex justify-between items-center pt-2">
               <span className="text-lg text-white font-bold">Total Estimated Cost</span>
               <span className="text-2xl text-green-400 font-black">
                 ${results.grand_total_cost.toLocaleString()}
               </span>
            </div>
          </div>
        </div>
      </div>

      {/* Material Comparison */}
      <div>
        <h3 className="text-2xl font-bold text-white mb-6 pl-2">Material Options</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {results.structure_results[0].comparisons.map((comp, idx) => (
            <div key={idx} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-indigo-500/50 transition-colors group">
              <h4 className="text-lg font-bold text-white mb-4 group-hover:text-indigo-400 transition-colors">{comp.material_name}</h4>
              <p className="text-3xl font-black text-white mb-6">${comp.estimated_cost.toLocaleString()}</p>
              <ul className="space-y-3 text-sm text-slate-400">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                  Lifespan: <span className="text-slate-200">{comp.lifespan_years} Years</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                  Warranty: <span className="text-slate-200">{comp.warranty_years} Years</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                  Wind Rating: <span className="text-slate-200">{comp.wind_rating_mph} MPH</span>
                </li>
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* ROI & Value */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         <div className="bg-gradient-to-br from-indigo-900/20 to-slate-900 border border-indigo-500/20 rounded-3xl p-8">
            <h3 className="text-xl font-bold text-white mb-4">Property Value Increase</h3>
            <p className="text-slate-400 mb-6">Estimated increase in home value immediately after installation.</p>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-green-400">${results.property_value.low_estimate.toLocaleString()}</span>
              <span className="text-slate-500 font-bold">-</span>
              <span className="text-3xl font-black text-green-400">${results.property_value.high_estimate.toLocaleString()}</span>
            </div>
         </div>
         <div className="bg-gradient-to-br from-yellow-900/20 to-slate-900 border border-yellow-500/20 rounded-3xl p-8">
            <h3 className="text-xl font-bold text-white mb-4">Solar Potential</h3>
            <p className="text-slate-400 mb-6">Potential savings with a 10.5kW solar system based on {results.annual_sunlight_hours} annual sunlight hours.</p>
            <div className="flex flex-col gap-2">
               <div className="flex justify-between">
                 <span className="text-slate-400">Annual Savings</span>
                 <span className="text-yellow-400 font-bold">${results.solar_roi.annual_savings.toLocaleString()}</span>
               </div>
               <div className="flex justify-between">
                 <span className="text-slate-400">10-Year Savings</span>
                 <span className="text-yellow-400 font-bold">${results.solar_roi.ten_year_savings.toLocaleString()}</span>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default ReportView;
