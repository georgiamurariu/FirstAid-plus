import { saveIncident } from '../storage/healthLogStorage';
import { callEmergency as dial } from './emergencyCall';
import { getCurrentLocation } from './locationService';

type Result = { ok: true } | { ok: false; error: string };

const EmergencyFacade = {
  async callEmergency(): Promise<Result> {
    try {
      const coords = await getCurrentLocation();
      try {
        dial();
      } catch (e) {
        console.warn('dial fallback failed', e);
      }
      try {
        await saveIncident({
          type: 'emergency',
          notes: `Auto-logged emergency at ${coords.latitude},${coords.longitude}`,
        });
      } catch (e) {
        console.warn('failed to save incident', e);
      }

      return { ok: true };
    } catch (e: any) {
      try {
        dial();
      } catch (err) {
        console.warn('dial failed after location error', err);
      }
      return { ok: false, error: e?.message || 'unknown error' };
    }
  }
};

export default EmergencyFacade;
