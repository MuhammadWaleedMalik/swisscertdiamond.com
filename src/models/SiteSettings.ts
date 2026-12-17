import { Schema, Document, models, model } from 'mongoose';

export interface ISiteSettings extends Document {
  contactEmail: string;
  contactPhone: string;
  address: string;
  updatedAt: Date;
}

const SiteSettingsSchema = new Schema<ISiteSettings>(
  {
    contactEmail: { type: String, default: 'contact@swisscertdiamond.invalid' },
    contactPhone: { type: String, default: '12345678' },
    address: { type: String, default: 'Switzerland' },
  },
  { timestamps: true }
);

const SiteSettings = models.SiteSettings || model<ISiteSettings>('SiteSettings', SiteSettingsSchema);
export default SiteSettings;
