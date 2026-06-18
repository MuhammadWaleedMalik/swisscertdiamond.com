import { Schema, Document, models, model } from 'mongoose';

export interface ISiteSettings extends Document {
  contactEmail: string;
  contactPhone: string;
  address: string;
  updatedAt: Date;
}

const SiteSettingsSchema = new Schema<ISiteSettings>(
  {
    contactEmail: { type: String, default: 'info@swisscertdiamond.ch' },
    contactPhone: { type: String, default: '+41 76 360 88 88' },
    address: { type: String, default: 'Switzerland' },
  },
  { timestamps: true }
);

const SiteSettings = models.SiteSettings || model<ISiteSettings>('SiteSettings', SiteSettingsSchema);
export default SiteSettings;
