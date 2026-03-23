/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { TICKETING_LINKS } from '../data/mockData';
import { ExternalLink, Ticket } from 'lucide-react';

export const TicketingLinks: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {TICKETING_LINKS.map((info) => (
        <a
          key={info.team}
          href={info.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between p-4 bg-white rounded-2xl border border-slate-100 shadow-sm hover:border-slate-300 hover:shadow-md transition-all group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:text-slate-900 transition-colors">
              <Ticket size={20} />
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900">{info.team}</div>
              <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                {info.platform}
              </div>
            </div>
          </div>
          <ExternalLink size={16} className="text-slate-300 group-hover:text-slate-900 transition-colors" />
        </a>
      ))}
    </div>
  );
};
