import { Component, ElementRef, Inject, OnInit, Renderer2, ViewChild, ViewContainerRef } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ControllerService } from '../services/controller.service';
import { Controller } from '../model/controller.model';
import RFB from "../../../../../node_modules/novnc-core/lib/rfb.js"


@Component({
  selector: 'app-vnc-dialog',
  templateUrl: './vnc-dialog.component.html',
  styleUrl: './vnc-dialog.component.css'
})
export class VncDialogComponent implements OnInit {
  // @ViewChild('vncDialog', {read : ViewContainerRef, static: false}) VNC!: ElementRef;

  title = "VNC_Client";
  public rfb!: RFB;

  loading = true;
  error_1 = false;


  constructor(
    @Inject(MAT_DIALOG_DATA) public controller: Controller,
    private dialogRef: MatDialogRef<VncDialogComponent, boolean>,
    private renderer: Renderer2,
    private controllerService: ControllerService,
  ) { }

  ngOnInit() {
    this.startClient();

    let errorTimeout = setTimeout(()=> {
      if(this.loading){
        this.loading = false;
        this.error_1 = true;
      }
    }, 20000);
  }

  ngAfterViewInit(){
    let vncContainer = document.getElementById("vncContainer");
    //let vncScreen = document.getElementById("screen");
    //let vncDialog = document.getElementById("vncDialog");

    const X1 = 480; /*Larghezza TFT frimed*/
    const H1 = 800; /*Altezza TFT frimed*/
    const W1 = 608; /*Larghezza Minima Moninor*/
    const Y1 = 808; /*Altezza minima Monitor*/

    const W = window.innerWidth; /*Larghezza e Altezza dispositivo in uso*/
    const H = window.innerHeight;

    let x = (X1 * W)/W1;
    //let y = (Y1 * H)/H1;
    let y = (x * H1)/X1;

    let scaleValueW = (x / X1); /**Scaling di X*/
    let scaleValueH = (y / Y1); /**Scaling di Y*/

    //console.log("X", x, "\nY", y);
    //console.log("SCALE W", scaleValueW, "\nSCALE H", scaleValueH);

    let scaleValue = Math.min(scaleValueH, scaleValueW);

    //vncDialog.style.width  = `${x+6}px !important`;
    //vncDialog.style.height = `${y+6}px !important`;

    if(scaleValue > 0 && scaleValue <= 1){
      //vncContainer.style.transform = `scale(${scaleValue})`;
    }else{
      //vncContainer.style.transform = `scale(1)`;
    }
  }

  startClient() {
    // Read parameters specified in the URL query string
    // By default, use the host and port of server that served this file
    const host = "www.aq-iot.net/aq-iot-vnc?token=";
    const port = "";
    const password = ""; // password of your vnc server
    const path = "";
    // Build the websocket URL used to connect
    let url = "ws";

    // console.log("CONTROLLER PRIMA DELLO START", this.controller);

    this.controllerService.startVNC(this.controller.id, this.scaleDisplay()).subscribe(data =>{
      //Ho ricevuto risposta posso abilitare la schermata
      this.loading = false;

      let screen = document.getElementById("screen")!;
      screen.style.display = "block";

      //console.log("TOKEN ",data);
      url = "wss://" + host + data.token;
      if (port) {
        url += ":" + port;
      }
      // url += "/" + path;

      //Per provare ho usato questo
      //url = `wss://www.aq-iot.net/aq-iot-vnc?token=${data.token}`;
      //console.log("URL: ", url);

      // Creating a new RFB object will start a new connection
      this.rfb = new RFB(screen, url, {
        credentials: { password: password },
      });
    });
  }

  public scaleDisplay(): number {
    const X1 = 480; /*Larghezza TFT frimed*/
    const H1 = 800; /*Altezza TFT frimed*/
    const W1 = 608; /*Larghezza Minima Moninor*/
    const Y1 = 808; /*Altezza minima Monitor*/

    const W = window.innerWidth; /*Larghezza e Altezza dispositivo in uso*/
    const H = window.innerHeight;

    let x = (X1 * W)/W1;
    //let y = (Y1 * H)/H1;
    let y = (x * H1)/X1;

    let scaleValueW = (x / X1); /**Scaling di X*/
    let scaleValueH = (y / Y1); /**Scaling di Y*/

    let scaleValue = Math.min(scaleValueH, scaleValueW);

    if(scaleValue > 0 && scaleValue <= 1){
      return parseFloat(scaleValue.toFixed(2));
    }else{
      return 1;
    }
  }

  /**
   * CHIUSURA DELLA DIALOG
   */
  public Close(){
    this.controllerService.stopVNC(this.controller.id).subscribe(data => {
      // console.log("CLOSE => ", data);
      this.dialogRef.close(true);
    });

    this.dialogRef.close(true)
  }

}
