import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { LogIn, UserPlus, Shield, Hotel, User } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

const Auth = () => {
	const navigate = useNavigate();
	const location = useLocation();
	const { signIn, signUp, isAuthenticated, role } = useAuth();
	const params = useMemo(() => new URLSearchParams(location.search), [location.search]);
	const initialMode = params.get('mode') === 'signup' ? 'signup' : 'signin';
	const [mode, setMode] = useState<'signin' | 'signup'>(initialMode);
	const [authRole, setAuthRole] = useState<'admin' | 'local' | 'user'>('local');
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState('');
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		if (isAuthenticated) {
			if (role === 'admin') navigate('/admin/dashboard', { replace: true });
			else if (role === 'local') navigate('/vendor/dashboard', { replace: true });
			else navigate('/', { replace: true });
		}
	}, [isAuthenticated, role, navigate]);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setError('');
		setLoading(true);
		try {
			if (mode === 'signin') {
				const ok = await signIn(email, password, authRole);
				if (!ok) setError('Invalid credentials');
			} else {
				const ok = await signUp(name, email, password, authRole);
				if (!ok) setError('Could not create account');
			}
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
			<Card className="w-full max-w-xl shadow-lg">
				<CardHeader className="text-center">
					<div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-3">
						{mode === 'signin' ? <LogIn className="h-6 w-6 text-primary" /> : <UserPlus className="h-6 w-6 text-primary" />}
					</div>
					<CardTitle className="text-2xl">{mode === 'signin' ? 'Sign in' : 'Sign up'}</CardTitle>
					<CardDescription>Choose your role: Admin, Local (Vendor), or User</CardDescription>
				</CardHeader>
				<CardContent>
					<Tabs value={mode} onValueChange={(v) => setMode(v as any)} className="space-y-6">
						<TabsList className="grid grid-cols-2">
							<TabsTrigger value="signin">Sign in</TabsTrigger>
							<TabsTrigger value="signup">Sign up</TabsTrigger>
						</TabsList>

						{/* Role Selection */}
						<div className="space-y-2">
							<Label>Continue as</Label>
							<RadioGroup value={authRole} onValueChange={(v) => setAuthRole(v as any)} className="grid grid-cols-3 gap-3">
								<label className="border rounded-md p-3 flex items-center space-x-2 cursor-pointer">
									<RadioGroupItem value="admin" id="r-admin" />
									<Shield className="h-4 w-4" />
									<span className="text-sm">Admin</span>
								</label>
								<label className="border rounded-md p-3 flex items-center space-x-2 cursor-pointer">
									<RadioGroupItem value="local" id="r-local" />
									<Hotel className="h-4 w-4" />
									<span className="text-sm">Local</span>
								</label>
								<label className="border rounded-md p-3 flex items-center space-x-2 cursor-pointer">
									<RadioGroupItem value="user" id="r-user" />
									<User className="h-4 w-4" />
									<span className="text-sm">User</span>
								</label>
							</RadioGroup>
						</div>

						{error && (
							<Alert variant="destructive">
								<AlertDescription>{error}</AlertDescription>
							</Alert>
						)}

						<form onSubmit={handleSubmit} className="space-y-4">
							{mode === 'signup' && (
								<div className="space-y-2">
									<Label htmlFor="name">Name</Label>
									<Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" required />
								</div>
							)}
							<div className="space-y-2">
								<Label htmlFor="email">Email</Label>
								<Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
							</div>
							<div className="space-y-2">
								<Label htmlFor="password">Password</Label>
								<Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required />
							</div>
							<Button type="submit" className="w-full" disabled={loading}>
								{loading ? 'Please wait...' : mode === 'signin' ? 'Sign in' : 'Create account'}
							</Button>
						</form>
					</Tabs>
				</CardContent>
			</Card>
		</div>
	);
};

export default Auth;

