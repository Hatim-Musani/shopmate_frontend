import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ScriptLoaderService {

  constructor() { }

  loadScript(scriptUrl: string, callback?: () => void): void {
    // Remove old script if it exists
    const existingScript = document.querySelector(`script[src="${scriptUrl}"]`);
    if (existingScript) {
      existingScript.remove();
      console.log(`Removed old script: ${scriptUrl}`);
    }

    // Load new script
    const script = document.createElement('script');
    script.src = scriptUrl;
    script.type = 'text/javascript';
    script.async = true;
    script.onload = () => {
      console.log(`Script ${scriptUrl} loaded successfully.`);
      if (callback) callback();
    };

    document.body.appendChild(script);
  }
}
