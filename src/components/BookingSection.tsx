import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Calendar,
  Car,
  Check,
  ClipboardCheck,
  Copy,
  ExternalLink,
  MessageSquare,
  Phone,
  User,
} from 'lucide-react';
import { BRAND } from '../data/studioData';

interface BookingSectionProps {
  preselectedService: string;
}

interface FormValues {
  customerName: string;
  mobileNumber: string;
  vehicleName: string;
  service: string;
  preferredDate: string;
  message: string;
}

interface FormErrors {
  customerName?: string;
  mobileNumber?: string;
  vehicleName?: string;
  service?: string;
  preferredDate?: string;
}

const SERVICE_OPTIONS = [
  'Premium Car Wash',
  'Steam Wash',
  'Car Detailing',
];

function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function BookingSection({
  preselectedService,
}: BookingSectionProps) {
  const today = getTodayDateString();
  const [values, setValues] = useState<FormValues>({
    customerName: '',
    mobileNumber: '',
    vehicleName: '',
    service: preselectedService || 'Premium Car Wash',
    preferredDate: today,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRequest, setSubmittedRequest] = useState<FormValues | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedService && SERVICE_OPTIONS.includes(preselectedService)) {
      setValues((prev) => ({ ...prev, service: preselectedService }));
      setSubmittedRequest(null);
    }
  }, [preselectedService]);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (data.customerName.trim().length < 2) {
      nextErrors.customerName = 'Please enter your full name (at least 2 characters).';
    }
    const digitsOnly = data.mobileNumber.replace(/\D/g, '');
    const normalizedDigits =
      digitsOnly.length === 12 && digitsOnly.startsWith('91')
        ? digitsOnly.slice(2)
        : digitsOnly;
    if (!/^[6-9]\d{9}$/.test(normalizedDigits)) {
      nextErrors.mobileNumber =
        'Enter a valid 10-digit Indian mobile number.';
    }
    if (data.vehicleName.trim().length < 2) {
      nextErrors.vehicleName =
        'Please enter your vehicle make or model (e.g. Scorpio-N, Fortuner, Swift).';
    }
    if (!data.service) {
      nextErrors.service = 'Please choose a service.';
    }
    if (!data.preferredDate) {
      nextErrors.preferredDate = 'Please select your preferred date.';
    } else if (data.preferredDate < today) {
      nextErrors.preferredDate = 'Preferred date cannot be in the past.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const cleanPayload: FormValues = {
      ...values,
      customerName: values.customerName.trim(),
      mobileNumber: values.mobileNumber.trim(),
      vehicleName: values.vehicleName.trim(),
      message: values.message.trim(),
    };
    setSubmittedRequest(cleanPayload);
    setCopied(false);
  };

  const handleCopySummary = async () => {
    if (!submittedRequest) return;
    const summary = [
      'LEVELUP CAR WASH — Appointment Request',
      `Name: ${submittedRequest.customerName}`,
      `Mobile: ${submittedRequest.mobileNumber}`,
      `Vehicle: ${submittedRequest.vehicleName}`,
      `Service: ${submittedRequest.service}`,
      `Preferred Date: ${submittedRequest.preferredDate}`,
      submittedRequest.message
        ? `Notes: ${submittedRequest.message}`
        : null,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmittedRequest(null);
    setErrors({});
    setValues({
      customerName: '',
      mobileNumber: '',
      vehicleName: '',
      service: preselectedService || 'Premium Car Wash',
      preferredDate: today,
      message: '',
    });
  };

  return (
    <section
      id="booking"
      className="relative border-t border-white/10 bg-[#0A0A0A] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#D6A928]">
            APPOINTMENT REQUEST
          </p>
          <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl [text-wrap:balance]">
            READY TO LEVEL UP YOUR RIDE?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#C8C8C8] sm:text-base">
            Submit your vehicle details and preferred service below. Requests are logged for review—not an automated bay reservation until our studio confirms your slot.
          </p>
        </div>

        <div className="mt-10 rounded-sm gold-hairline bg-[#151515] p-6 sm:p-10">
          {!submittedRequest ? (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Customer Name */}
                <div>
                  <label
                    htmlFor="customerName"
                    className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-[#E5E5E5]"
                  >
                    <User className="h-3.5 w-3.5 text-[#D6A928]" aria-hidden="true" />
                    <span>CUSTOMER NAME *</span>
                  </label>
                  <input
                    id="customerName"
                    name="customerName"
                    type="text"
                    required
                    value={values.customerName}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, customerName: e.target.value }));
                      if (errors.customerName) {
                        setErrors((err) => ({ ...err, customerName: undefined }));
                      }
                    }}
                    placeholder="Enter your full name"
                    aria-invalid={Boolean(errors.customerName)}
                    className="min-h-12 w-full rounded-sm border border-white/15 bg-[#0A0A0A] px-4 text-sm text-white placeholder:text-white/40 transition-colors focus:border-[#D6A928] focus:outline-none focus:ring-1 focus:ring-[#D6A928]"
                  />
                  {errors.customerName && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.customerName}</span>
                    </p>
                  )}
                </div>

                {/* Mobile Number */}
                <div>
                  <label
                    htmlFor="mobileNumber"
                    className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-[#E5E5E5]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#D6A928]" aria-hidden="true" />
                    <span>MOBILE NUMBER *</span>
                  </label>
                  <input
                    id="mobileNumber"
                    name="mobileNumber"
                    type="tel"
                    inputMode="tel"
                    required
                    value={values.mobileNumber}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, mobileNumber: e.target.value }));
                      if (errors.mobileNumber) {
                        setErrors((err) => ({ ...err, mobileNumber: undefined }));
                      }
                    }}
                    placeholder="10-digit mobile number"
                    aria-invalid={Boolean(errors.mobileNumber)}
                    className="min-h-12 w-full rounded-sm border border-white/15 bg-[#0A0A0A] px-4 text-sm text-white placeholder:text-white/40 transition-colors focus:border-[#D6A928] focus:outline-none focus:ring-1 focus:ring-[#D6A928]"
                  />
                  {errors.mobileNumber && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.mobileNumber}</span>
                    </p>
                  )}
                </div>

                {/* Vehicle Name */}
                <div>
                  <label
                    htmlFor="vehicleName"
                    className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-[#E5E5E5]"
                  >
                    <Car className="h-3.5 w-3.5 text-[#D6A928]" aria-hidden="true" />
                    <span>VEHICLE NAME *</span>
                  </label>
                  <input
                    id="vehicleName"
                    name="vehicleName"
                    type="text"
                    required
                    value={values.vehicleName}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, vehicleName: e.target.value }));
                      if (errors.vehicleName) {
                        setErrors((err) => ({ ...err, vehicleName: undefined }));
                      }
                    }}
                    placeholder="e.g. Mahindra Scorpio-N, Toyota Fortuner"
                    aria-invalid={Boolean(errors.vehicleName)}
                    className="min-h-12 w-full rounded-sm border border-white/15 bg-[#0A0A0A] px-4 text-sm text-white placeholder:text-white/40 transition-colors focus:border-[#D6A928] focus:outline-none focus:ring-1 focus:ring-[#D6A928]"
                  />
                  {errors.vehicleName && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.vehicleName}</span>
                    </p>
                  )}
                </div>

                {/* Select Service */}
                <div>
                  <label
                    htmlFor="service"
                    className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-[#E5E5E5]"
                  >
                    <ClipboardCheck className="h-3.5 w-3.5 text-[#D6A928]" aria-hidden="true" />
                    <span>SELECT SERVICE *</span>
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={values.service}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, service: e.target.value }));
                      if (errors.service) {
                        setErrors((err) => ({ ...err, service: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.service)}
                    className="min-h-12 w-full rounded-sm border border-white/15 bg-[#0A0A0A] px-4 text-sm text-white transition-colors focus:border-[#D6A928] focus:outline-none focus:ring-1 focus:ring-[#D6A928]"
                  >
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option} className="bg-[#151515]">
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.service}</span>
                    </p>
                  )}
                </div>

                {/* Preferred Date */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="preferredDate"
                    className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-[#E5E5E5]"
                  >
                    <Calendar className="h-3.5 w-3.5 text-[#D6A928]" aria-hidden="true" />
                    <span>PREFERRED DATE *</span>
                  </label>
                  <input
                    id="preferredDate"
                    name="preferredDate"
                    type="date"
                    min={today}
                    required
                    value={values.preferredDate}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, preferredDate: e.target.value }));
                      if (errors.preferredDate) {
                        setErrors((err) => ({ ...err, preferredDate: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.preferredDate)}
                    className="min-h-12 w-full rounded-sm border border-white/15 bg-[#0A0A0A] px-4 text-sm text-white [color-scheme:dark] transition-colors focus:border-[#D6A928] focus:outline-none focus:ring-1 focus:ring-[#D6A928]"
                  />
                  {errors.preferredDate && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.preferredDate}</span>
                    </p>
                  )}
                </div>

                {/* Additional Message */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="message"
                    className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-[#E5E5E5]"
                  >
                    <MessageSquare className="h-3.5 w-3.5 text-[#D6A928]" aria-hidden="true" />
                    <span>ADDITIONAL MESSAGE</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    value={values.message}
                    onChange={(e) =>
                      setValues((v) => ({ ...v, message: e.target.value }))
                    }
                    placeholder="Any specific dirt, interior stains, or time preference you want us to know?"
                    className="w-full rounded-sm border border-white/15 bg-[#0A0A0A] p-4 text-sm text-white placeholder:text-white/40 transition-colors focus:border-[#D6A928] focus:outline-none focus:ring-1 focus:ring-[#D6A928]"
                  />
                </div>
              </div>

              <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
                <p className="text-xs text-[#C8C8C8]">
                  Balbawa Road, Near Hebron World School, Fatehgarh Churian
                </p>
                <button
                  type="submit"
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-sm bg-[#D6A928] px-8 py-3.5 text-xs font-bold tracking-widest text-[#050505] transition-colors duration-200 hover:bg-[#E8C14D] gold-glow-subtle sm:w-auto whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  SUBMIT BOOKING
                </button>
              </div>
            </form>
          ) : (
            <div
              role="status"
              aria-live="polite"
              className="space-y-6"
            >
              <div className="flex flex-col gap-3 border-b border-white/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-semibold tracking-[0.2em] text-[#D6A928]">
                    REQUEST PREPARED · PENDING STUDIO CONFIRMATION
                  </p>
                  <h3 className="mt-1 font-display text-3xl font-bold text-white">
                    Appointment Request Ready
                  </h3>
                </div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#D6A928]/50 bg-[#0A0A0A] text-[#D6A928]">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>

              <p className="text-sm leading-relaxed text-[#E5E5E5]">
                Thank you, <strong className="text-white">{submittedRequest.customerName}</strong>. Your appointment request details are validated and summarized below. Because this website is not linked to an automated live bay calendar, <strong className="text-[#D6A928]">your slot is not automatically confirmed yet</strong>—copy your request summary and send it directly to <strong className="text-white">{BRAND.instagramHandle}</strong> on Instagram or visit us at Balbawa Road.
              </p>

              <dl className="grid grid-cols-1 gap-4 rounded-sm border border-white/10 bg-[#0A0A0A] p-5 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs text-[#C8C8C8]">Customer Name</dt>
                  <dd className="mt-0.5 font-semibold text-white">
                    {submittedRequest.customerName}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#C8C8C8]">Mobile Number</dt>
                  <dd className="mt-0.5 font-semibold tabular-nums text-white">
                    {submittedRequest.mobileNumber}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#C8C8C8]">Vehicle</dt>
                  <dd className="mt-0.5 font-semibold text-white">
                    {submittedRequest.vehicleName}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#C8C8C8]">Requested Service</dt>
                  <dd className="mt-0.5 font-semibold text-[#D6A928]">
                    {submittedRequest.service}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#C8C8C8]">Preferred Date</dt>
                  <dd className="mt-0.5 font-semibold tabular-nums text-white">
                    {submittedRequest.preferredDate}
                  </dd>
                </div>
                {submittedRequest.message && (
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-[#C8C8C8]">Notes</dt>
                    <dd className="mt-0.5 text-white">
                      {submittedRequest.message}
                    </dd>
                  </div>
                )}
              </dl>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-[#D6A928] px-6 py-3 text-xs font-bold tracking-widest text-[#050505] transition-colors hover:bg-[#E8C14D] whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>COPIED REQUEST SUMMARY</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>COPY REQUEST SUMMARY</span>
                    </>
                  )}
                </button>

                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-[#D6A928]/60 px-6 py-3 text-xs font-semibold tracking-widest text-white transition-colors hover:border-[#D6A928] hover:text-[#D6A928] whitespace-nowrap"
                >
                  <span>MESSAGE {BRAND.instagramHandle.toUpperCase()}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-12 items-center justify-center rounded-sm border border-white/15 px-5 py-3 text-xs font-semibold tracking-widest text-[#C8C8C8] transition-colors hover:border-white/40 hover:text-white whitespace-nowrap"
                >
                  NEW REQUEST
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
