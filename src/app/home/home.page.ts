import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

// 1. Importamos los componentes de UI de Ionic
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, 
  IonButton, IonIcon, IonCard, IonCardHeader, 
  IonCardContent, IonCardTitle, IonCardSubtitle,
  IonBadge, IonLabel, IonItem
} from '@ionic/angular/standalone';

// 2. Importamos el sistema de iconos
import { addIcons } from 'ionicons';
import { checkmarkCircle, warning, alertCircle, phonePortrait, informationCircle } from 'ionicons/icons';

// import { Haptics, NotificationType } from '@capacitor/haptics';

enum NotificationType {
  Success = 'SUCCESS',
  Warning = 'WARNING',
  Error = 'ERROR'
}

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  // 3. Añadimos los componentes de Ionic al array de imports
  imports: [
    CommonModule, IonHeader, IonToolbar, IonTitle, IonContent, 
    IonButton, IonIcon, IonCard, IonCardHeader, 
    IonCardContent, IonCardTitle, IonCardSubtitle,
    IonBadge, IonLabel, IonItem
  ]
})
export class HomePage implements OnInit {
  lastAction = signal<string | null>(null);
  isSupported = signal<boolean>(true);
  public NotificationType = NotificationType;

  constructor() {
    // 4. Registramos los iconos que vamos a usar en el HTML
    addIcons({ checkmarkCircle, warning, alertCircle, phonePortrait, informationCircle });
  }

  ngOnInit() {
    if (typeof window !== 'undefined' && !window.navigator.vibrate) {
      this.isSupported.set(false);
    }
  }

  async triggerHaptic(type: NotificationType) {
    this.lastAction.set(`Ejecutando: ${type}`);
    
    try {
      // await Haptics.notification({ type: type });
      this.simulateHaptics(type);
    } catch (error) {
      console.error('Error en haptics:', error);
    }

    setTimeout(() => this.lastAction.set(null), 2000);
  }

  private simulateHaptics(type: NotificationType) {
    if (typeof window !== 'undefined' && window.navigator.vibrate) {
      switch (type) {
        case NotificationType.Success: window.navigator.vibrate([50, 50, 50]); break;
        case NotificationType.Warning: window.navigator.vibrate([200, 100, 200]); break;
        case NotificationType.Error: window.navigator.vibrate([300, 100, 300, 100, 300]); break;
      }
    }
  }
}
