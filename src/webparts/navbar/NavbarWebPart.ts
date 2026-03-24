import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as React from 'react';
import * as ReactDom from 'react-dom';

import { Navbar } from './components/Navbar';
import { INavbarProps } from './components/INavbarProps';

export default class NavbarWebPart extends BaseClientSideWebPart<INavbarProps> {

  public render(): void {
    const element: React.ReactElement<INavbarProps> = React.createElement(
      Navbar,
      this.properties // pasa todas las props de una vez
    );

    ReactDom.render(element, this.domElement);
  }

  protected onDispose(): void {
    ReactDom.unmountComponentAtNode(this.domElement);
  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [
        {
          header: { description: 'Configuración de URLs del Navbar' },
          groups: [
            {
              groupName: 'Nosotros',
              groupFields: [
                PropertyPaneTextField('nosMisionUrl', { label: 'URL - Misión' }),
                PropertyPaneTextField('nosVisionUrl', { label: 'URL - Visión' }),
                PropertyPaneTextField('nosEstrategiaUrl', { label: 'URL - Estrategia' }),
                PropertyPaneTextField('nosCulturaUrl', { label: 'URL - Cultura' })
              ]
            },
            {
              groupName: 'Beneficios',
              groupFields: [
                PropertyPaneTextField('benSeguroUrl', { label: 'URL - Seguro' }),
                PropertyPaneTextField('benAlianzasUrl', { label: 'URL - Alianzas' }),
                PropertyPaneTextField('benConveniosUrl', { label: 'URL - Convenios' }),
                PropertyPaneTextField('benPlanTelUrl', { label: 'URL - Plan Teléfono' }),
                PropertyPaneTextField('benPlanCarreraUrl', { label: 'URL - Plan Carrera' })
              ]
            },
            {
              groupName: 'Políticas y Procedimientos',
              groupFields: [
                PropertyPaneTextField('ppReglamentoUrl', { label: 'URL - Reglamento' }),
                PropertyPaneTextField('ppConductaUrl', { label: 'URL - Código de Conducta' }),
                PropertyPaneTextField('ppInduccionUrl', { label: 'URL - Procesos de Inducción' }),
                PropertyPaneTextField('ppVacacionesUrl', { label: 'URL - Vacaciones y Ausentismos' }),
                PropertyPaneTextField('ppReembolsosUrl', { label: 'URL - Reembolsos y Gastos' }),
                PropertyPaneTextField('ppCajaChicaUrl', { label: 'URL - Uso de Caja Chica' }),
                PropertyPaneTextField('ppProveedoresUrl', { label: 'URL - Manejo de Proveedores' }),
                PropertyPaneTextField('ppSegInfoUrl', { label: 'URL - Seguridad de Información' }),
              ]
            },
            {
              groupName: 'Comunicaciones',
              groupFields: [
                PropertyPaneTextField('comNoticiasUrl', { label: 'URL - Noticias' }),
                PropertyPaneTextField('comBoletinesArtUrl', { label: 'URL - Boletines Artículos' }),
                PropertyPaneTextField('comBoletinesPrensaUrl', { label: 'URL - Boletines Prensa' }),
                PropertyPaneTextField('comInternasUrl', { label: 'URL - Comunicaciones Internas' }),
                PropertyPaneTextField('comCumpleanosUrl', { label: 'URL - Cumpleaños' }),
                PropertyPaneTextField('comPlanMensualUrl', { label: 'URL - Planificación Mensual' }),
                PropertyPaneTextField('comFeriadosUrl', { label: 'URL - Feriados' })
              ]
            },
            {
              groupName: 'Mesa de Servicio',
              groupFields: [
                PropertyPaneTextField('msRolPagoUrl', { label: 'URL - Rol de Pago' }),
                PropertyPaneTextField('msCertificadosUrl', { label: 'URL - Solicitud de Certificados' }),
                PropertyPaneTextField('msPermisosUrl', { label: 'URL - Permisos y Ausentismos' }),
                PropertyPaneTextField('msLiquidacionesAsociadosUrl', { label: 'URL - Liquidaciones Asociados' }),
                PropertyPaneTextField('msLiquidacionesSociosUrl', { label: 'URL - Liquidaciones Socios' })
              ]
            },
            {
              groupName: 'Reportería',
              groupFields: [
                PropertyPaneTextField('repCarteraUrl', { label: 'URL - Cartera' }),
                PropertyPaneTextField('repLiquidacionesUrl', { label: 'URL - Liquidaciones (Ingresos y Gastos)' })
              ]
            }
          ]
        }
      ]
    };
  }
}
