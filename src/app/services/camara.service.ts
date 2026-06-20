import { Injectable } from '@angular/core';
import { Firestore, doc, getDoc, setDoc } from '@angular/fire/firestore';

@Injectable({
  providedIn: 'root'
})
export class CamaraService {

  private docPath = 'config/camara';

  constructor(private firestore: Firestore) {}

  async getUrl(): Promise<string> {
    const ref = doc(this.firestore, this.docPath);
    const snap = await getDoc(ref);
    return snap.exists() ? snap.data()['url'] : '';
  }

  async setUrl(url: string): Promise<void> {
    const ref = doc(this.firestore, this.docPath);
    await setDoc(ref, { url });
  }
}