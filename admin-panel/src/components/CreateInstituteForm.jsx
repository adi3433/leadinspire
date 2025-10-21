import { useState } from 'react';
import { Upload, Building2, Mail, Phone, Globe, Palette } from 'lucide-react';

export default function CreateInstituteForm({ onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    instituteName: '',
    instituteTagline: '',
    googleSheetsApiKey: '',
    plusOneSheetId: '',
    plusTwoSheetId: '',
    plusOneRange: 'E6!A2:B59',
    plusTwoRange: 'E6!A2:B74',
    primaryColor: '#FFFFFF',
    accentColor: '#FCD34D',
    backgroundColor: '#000000',
    email: '',
    phone: '',
    website: '',
    showPlusOne: true,
    showPlusTwo: true,
    enableExport: true,
    enableSearch: true,
    enableChapterDetails: true
  });

  const [logo, setLogo] = useState(null);
  const [logoPreview, setLogoPreview] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setLogo(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const data = new FormData();
    
    // Append all form fields
    Object.keys(formData).forEach(key => {
      data.append(key, formData[key]);
    });

    // Append logo if selected
    if (logo) {
      data.append('logo', logo);
    }

    try {
      await onSubmit(data);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-6">
      {/* Basic Information */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <Building2 className="w-5 h-5" />
          Basic Information
        </h3>
        
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Institute Name *
          </label>
          <input
            type="text"
            name="instituteName"
            value={formData.instituteName}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="ABC Academy"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Tagline
          </label>
          <input
            type="text"
            name="instituteTagline"
            value={formData.instituteTagline}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Excellence in Education"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Logo
          </label>
          <div className="flex items-center gap-4">
            <label className="flex-1 cursor-pointer">
              <div className="flex items-center justify-center gap-2 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-gray-300 hover:bg-gray-700 transition-colors">
                <Upload className="w-4 h-4" />
                {logo ? logo.name : 'Choose logo file'}
              </div>
              <input
                type="file"
                accept="image/png,image/jpeg,image/jpg,image/svg+xml"
                onChange={handleLogoChange}
                className="hidden"
              />
            </label>
            {logoPreview && (
              <img
                src={logoPreview}
                alt="Logo preview"
                className="w-16 h-16 object-contain bg-gray-800 rounded-lg p-2"
              />
            )}
          </div>
          <p className="text-xs text-gray-500 mt-1">PNG, JPG, or SVG (max 5MB)</p>
        </div>
      </div>

      {/* Google Sheets Configuration */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white">Google Sheets Configuration</h3>
        
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Google Sheets API Key *
          </label>
          <input
            type="text"
            name="googleSheetsApiKey"
            value={formData.googleSheetsApiKey}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
            placeholder="AIzaSy..."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Plus One Sheet ID *
            </label>
            <input
              type="text"
              name="plusOneSheetId"
              value={formData.plusOneSheetId}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
              placeholder="1pNVv..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Plus Two Sheet ID *
            </label>
            <input
              type="text"
              name="plusTwoSheetId"
              value={formData.plusTwoSheetId}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
              placeholder="1X-Bv..."
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Plus One Range
            </label>
            <input
              type="text"
              name="plusOneRange"
              value={formData.plusOneRange}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Plus Two Range
            </label>
            <input
              type="text"
              name="plusTwoRange"
              value={formData.plusTwoRange}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
            />
          </div>
        </div>
      </div>

      {/* Branding */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <Palette className="w-5 h-5" />
          Branding
        </h3>
        
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Primary Color
            </label>
            <input
              type="color"
              name="primaryColor"
              value={formData.primaryColor}
              onChange={handleChange}
              className="w-full h-10 bg-gray-800 border border-gray-700 rounded-lg cursor-pointer"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Accent Color
            </label>
            <input
              type="color"
              name="accentColor"
              value={formData.accentColor}
              onChange={handleChange}
              className="w-full h-10 bg-gray-800 border border-gray-700 rounded-lg cursor-pointer"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Background Color
            </label>
            <input
              type="color"
              name="backgroundColor"
              value={formData.backgroundColor}
              onChange={handleChange}
              className="w-full h-10 bg-gray-800 border border-gray-700 rounded-lg cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white">Contact Information (Optional)</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
              <Mail className="w-4 h-4" />
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="info@institute.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
              <Phone className="w-4 h-4" />
              Phone
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="+91 1234567890"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
              <Globe className="w-4 h-4" />
              Website
            </label>
            <input
              type="url"
              name="website"
              value={formData.website}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="https://institute.com"
            />
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white">Features</h3>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[
            { name: 'showPlusOne', label: 'Show Plus One' },
            { name: 'showPlusTwo', label: 'Show Plus Two' },
            { name: 'enableExport', label: 'Enable Export' },
            { name: 'enableSearch', label: 'Enable Search' },
            { name: 'enableChapterDetails', label: 'Chapter Details' }
          ].map(feature => (
            <label key={feature.name} className="flex items-center gap-2 text-gray-300 cursor-pointer">
              <input
                type="checkbox"
                name={feature.name}
                checked={formData[feature.name]}
                onChange={handleChange}
                className="w-4 h-4 rounded border-gray-700 bg-gray-800 text-blue-500 focus:ring-2 focus:ring-blue-500"
              />
              {feature.label}
            </label>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-4 pt-4 border-t border-gray-800">
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-2 text-gray-300 hover:text-white transition-colors"
          disabled={submitting}
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={submitting}
          className="px-6 py-3 bg-white text-black rounded-lg font-semibold hover:bg-gray-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {submitting ? 'Creating...' : 'Create & Deploy'}
        </button>
      </div>
    </form>
  );
}
