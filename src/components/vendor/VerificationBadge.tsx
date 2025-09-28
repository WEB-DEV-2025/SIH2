import { useState } from 'react';
import { useVendor } from '@/contexts/VendorContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Shield, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Upload, 
  FileText,
  Camera,
  AlertCircle,
  Star
} from 'lucide-react';

const VerificationBadge = () => {
  const { vendor, verificationRequest, submitVerificationRequest, isLoading } = useVendor();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [documents, setDocuments] = useState({
    businessLicense: '',
    gstCertificate: '',
    bankAccount: '',
    identityProof: '',
    addressProof: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setDocuments(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Basic validation
    const requiredDocs = ['businessLicense', 'gstCertificate', 'identityProof', 'addressProof'];
    const missingDocs = requiredDocs.filter(doc => !documents[doc as keyof typeof documents]);
    
    if (missingDocs.length > 0) {
      setError('Please provide all required documents');
      return;
    }

    try {
      await submitVerificationRequest(documents);
      setSuccess('Verification request submitted successfully!');
      setIsDialogOpen(false);
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      setError('Failed to submit verification request');
    }
  };

  const getVerificationStatus = () => {
    if (vendor?.isVerified) {
      return {
        status: 'verified',
        icon: <CheckCircle className="h-5 w-5 text-green-500" />,
        title: 'Verified Vendor',
        description: 'Your business is verified and trusted by customers',
        color: 'bg-green-100 text-green-800 border-green-200'
      };
    }

    if (verificationRequest) {
      switch (verificationRequest.status) {
        case 'pending':
          return {
            status: 'pending',
            icon: <Clock className="h-5 w-5 text-yellow-500" />,
            title: 'Verification Pending',
            description: 'Your verification request is under review',
            color: 'bg-yellow-100 text-yellow-800 border-yellow-200'
          };
        case 'under_review':
          return {
            status: 'under_review',
            icon: <AlertCircle className="h-5 w-5 text-blue-500" />,
            title: 'Under Review',
            description: 'Our team is reviewing your documents',
            color: 'bg-blue-100 text-blue-800 border-blue-200'
          };
        case 'approved':
          return {
            status: 'approved',
            icon: <CheckCircle className="h-5 w-5 text-green-500" />,
            title: 'Approved',
            description: 'Your verification has been approved',
            color: 'bg-green-100 text-green-800 border-green-200'
          };
        case 'rejected':
          return {
            status: 'rejected',
            icon: <XCircle className="h-5 w-5 text-red-500" />,
            title: 'Verification Rejected',
            description: verificationRequest.comments || 'Please review and resubmit your documents',
            color: 'bg-red-100 text-red-800 border-red-200'
          };
        default:
          return {
            status: 'unknown',
            icon: <AlertCircle className="h-5 w-5 text-gray-500" />,
            title: 'Unknown Status',
            description: 'Please contact support',
            color: 'bg-gray-100 text-gray-800 border-gray-200'
          };
      }
    }

    return {
      status: 'not_applied',
      icon: <Shield className="h-5 w-5 text-gray-500" />,
      title: 'Not Verified',
      description: 'Apply for verification to build trust with customers',
      color: 'bg-gray-100 text-gray-800 border-gray-200'
    };
  };

  const verificationStatus = getVerificationStatus();
  const canApply = !vendor?.isVerified && !verificationRequest;

  const benefits = [
    {
      icon: <Star className="h-5 w-5 text-yellow-500" />,
      title: 'Verified Badge',
      description: 'Display a verified badge on your profile'
    },
    {
      icon: <Shield className="h-5 w-5 text-blue-500" />,
      title: 'Customer Trust',
      description: 'Build trust and credibility with customers'
    },
    {
      icon: <CheckCircle className="h-5 w-5 text-green-500" />,
      title: 'Priority Support',
      description: 'Get priority customer support'
    },
    {
      icon: <Star className="h-5 w-5 text-purple-500" />,
      title: 'Higher Rankings',
      description: 'Appear higher in search results'
    }
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Shield className="h-5 w-5" />
          <span>Verification Status</span>
        </CardTitle>
        <CardDescription>
          Verify your business to build trust and credibility
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Current Status */}
        <div className="flex items-center justify-between p-4 border rounded-lg">
          <div className="flex items-center space-x-3">
            {verificationStatus.icon}
            <div>
              <h3 className="font-semibold">{verificationStatus.title}</h3>
              <p className="text-sm text-muted-foreground">{verificationStatus.description}</p>
            </div>
          </div>
          <Badge className={verificationStatus.color}>
            {verificationStatus.status.replace('_', ' ').toUpperCase()}
          </Badge>
        </div>

        {/* Alerts */}
        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        
        {success && (
          <Alert>
            <AlertDescription>{success}</AlertDescription>
          </Alert>
        )}

        {/* Benefits */}
        {!vendor?.isVerified && (
          <div>
            <h3 className="font-semibold mb-3">Verification Benefits</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 border rounded-lg">
                  {benefit.icon}
                  <div>
                    <p className="font-medium text-sm">{benefit.title}</p>
                    <p className="text-xs text-muted-foreground">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Button */}
        {canApply && (
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="w-full">
                <Shield className="h-4 w-4 mr-2" />
                Apply for Verification
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Apply for Verification</DialogTitle>
                <DialogDescription>
                  Submit your business documents to get verified and build trust with customers
                </DialogDescription>
              </DialogHeader>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="businessLicense">Business License *</Label>
                    <div className="flex items-center space-x-2">
                      <Input
                        id="businessLicense"
                        placeholder="Upload business license document"
                        value={documents.businessLicense}
                        onChange={(e) => handleInputChange('businessLicense', e.target.value)}
                        required
                      />
                      <Button type="button" variant="outline" size="sm">
                        <Upload className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="gstCertificate">GST Certificate *</Label>
                    <div className="flex items-center space-x-2">
                      <Input
                        id="gstCertificate"
                        placeholder="Upload GST certificate"
                        value={documents.gstCertificate}
                        onChange={(e) => handleInputChange('gstCertificate', e.target.value)}
                        required
                      />
                      <Button type="button" variant="outline" size="sm">
                        <Upload className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="bankAccount">Bank Account Details</Label>
                    <div className="flex items-center space-x-2">
                      <Input
                        id="bankAccount"
                        placeholder="Upload bank account statement"
                        value={documents.bankAccount}
                        onChange={(e) => handleInputChange('bankAccount', e.target.value)}
                      />
                      <Button type="button" variant="outline" size="sm">
                        <Upload className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="identityProof">Identity Proof *</Label>
                    <div className="flex items-center space-x-2">
                      <Input
                        id="identityProof"
                        placeholder="Upload Aadhaar/PAN card"
                        value={documents.identityProof}
                        onChange={(e) => handleInputChange('identityProof', e.target.value)}
                        required
                      />
                      <Button type="button" variant="outline" size="sm">
                        <Upload className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="addressProof">Address Proof *</Label>
                    <div className="flex items-center space-x-2">
                      <Input
                        id="addressProof"
                        placeholder="Upload address proof document"
                        value={documents.addressProof}
                        onChange={(e) => handleInputChange('addressProof', e.target.value)}
                        required
                      />
                      <Button type="button" variant="outline" size="sm">
                        <Upload className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-muted rounded-lg">
                  <h4 className="font-semibold mb-2">Document Requirements:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• All documents must be clear and readable</li>
                    <li>• Documents should be in PDF, JPG, or PNG format</li>
                    <li>• File size should not exceed 5MB per document</li>
                    <li>• Verification typically takes 2-3 business days</li>
                  </ul>
                </div>

                <div className="flex justify-end space-x-2">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={isLoading}>
                    {isLoading ? 'Submitting...' : 'Submit Application'}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        )}

        {/* Verification Request Details */}
        {verificationRequest && (
          <div className="p-4 border rounded-lg">
            <h3 className="font-semibold mb-3">Application Details</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Submitted:</span>
                <span>{new Date(verificationRequest.submittedAt).toLocaleDateString()}</span>
              </div>
              {verificationRequest.reviewedAt && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Reviewed:</span>
                  <span>{new Date(verificationRequest.reviewedAt).toLocaleDateString()}</span>
                </div>
              )}
              {verificationRequest.comments && (
                <div>
                  <span className="text-muted-foreground">Comments:</span>
                  <p className="mt-1 p-2 bg-muted rounded text-sm">{verificationRequest.comments}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default VerificationBadge;
