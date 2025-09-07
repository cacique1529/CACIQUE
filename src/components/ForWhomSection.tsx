import React from 'react';
import { UserCheck, CheckCircle2 } from 'lucide-react';

const targetAudience = [
  'Mães com bebês entre 6 e 12 meses',
  'Que sentem culpa, cansaço ou insegurança',
  'Que tentaram de tudo e ainda não viram resultado',
  'Que querem transformar a hora da comida em um momento feliz',
  'Mães que trabalham e precisam de praticidade',
];

const ForWhomSection: React.FC = () => {
  return (
    <section className="py-16 px-4 bg-creme">
      <div className="container mx-auto max-w-3xl text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-brand-pink mb-10 flex items-center justify-center">
          <UserCheck className="w-8 h-8 mr-3" />
          Pra quem é esse eBook?
        </h2>
        
        <div className="bg-white border border-gray-200 rounded-xl p-8 md:p-10">
          <div className="space-y-5 text-left">
            {targetAudience.map((item, index) => (
              <div key={index} className="flex items-center">
                <CheckCircle2 className="text-pink-500 w-7 h-7 mr-4 flex-shrink-0" />
                <p className="text-gray-800 text-lg">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ForWhomSection;
