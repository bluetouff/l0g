import { cubaGrabEditions } from '../config/cuba-grab-publication.mjs';
import { dependenceEditions } from '../config/dependence-publication.mjs';
import { aiHeirsEditions } from '../config/ai-heirs-publication.mjs';
import { trumpWarChestEditions } from '../config/trump-war-chest-publication.mjs';
import { shadowFleetEditions } from '../config/shadow-fleet-publication.mjs';
import { aiCreditorsEditions } from '../config/ai-creditors-publication.mjs';
import { nvidiaEditions } from '../config/nvidia-publication.mjs';
import { nvidiaVolumeTwoEditions } from '../config/nvidia-volume-two-publication.mjs';
import { encryptionBackdoorEditions } from '../config/encryption-backdoor-publication.mjs';
import { ordinaryMachinesEditions } from '../config/ordinary-machines-publication.mjs';
import { cumcumEditions } from '../config/cumcum-publication.mjs';
import { insurancePromiseEditions } from '../config/insurance-promise-publication.mjs';
import { cyberRecoveryEditions } from '../config/cyber-recovery-publication.mjs';
import { debtEditions } from '../config/debt-publication.mjs';
import { microsoftEditions } from '../config/microsoft-publication.mjs';
import { reservesEditions } from '../config/reserves-publication.mjs';
import { slowdownEditions } from '../config/ai-slowdown-publication.mjs';
import { scpiEditions } from '../config/scpi-publication.mjs';

// Each chapter order comes from the published book, independently of archive dates.
export function archiveSeries(lang: 'fr' | 'en') {
  return [
    cubaGrabEditions, dependenceEditions, aiHeirsEditions,
    trumpWarChestEditions, shadowFleetEditions, aiCreditorsEditions,
    nvidiaEditions, nvidiaVolumeTwoEditions, encryptionBackdoorEditions,
    ordinaryMachinesEditions, cumcumEditions, insurancePromiseEditions,
    cyberRecoveryEditions, debtEditions, microsoftEditions,
    reservesEditions, slowdownEditions, scpiEditions,
  ].map(editions => {
    const book = editions[lang];
    return {
      label: book.title, href: book.path,
      chapters: book.chapters.map(c => ({ label: c.title, href: c.route })),
    };
  });
}
