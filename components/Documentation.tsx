'use client';

import React, { useState } from 'react';
import { Button } from '@/components/lib';
import { Card, CardTitle, CardDescription, CardContent } from '@/components/lib';
import { Input } from '@/components/lib';
import { useToast, Toast } from '@/components/lib';
import { Mail, Lock, MessageSquare, User, Zap, Code2, Copy, Check } from 'lucide-react';

export default function Documentation() {
  const { addToast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleLoadingDemo = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      addToast(Toast.success('Success! Operation completed.'));
    }, 2000);
  };

  const copyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(id);
    addToast(Toast.success('Code copied!'));
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const CodeBlock = ({ code, id }: { code: string; id: string }) => (
    <div className="relative bg-slate-900 rounded-lg p-4 border border-purple-500/20">
      <button
        onClick={() => copyCode(code, id)}
        className="absolute top-2 right-2 p-2 rounded hover:bg-slate-800 transition-colors"
        title="Copy code"
      >
        {copiedCode === id ? (
          <Check className="w-4 h-4 text-green-400" />
        ) : (
          <Copy className="w-4 h-4 text-gray-400" />
        )}
      </button>
      <pre className="text-xs sm:text-sm text-gray-300 overflow-x-auto font-mono">
        <code>{code}</code>
      </pre>
    </div>
  );

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-purple-900 to-slate-950 py-8 sm:py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-12 sm:mb-16 relative">
          <div className="absolute inset-0 -z-10 opacity-30">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
          </div>
          
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-4">
            <Zap className="text-purple-400 w-6 h-6 sm:w-8 sm:h-8 animate-pulse" />
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-linear-to-r from-purple-400 via-pink-400 to-purple-400">
              Component Library
            </h1>
            <Code2 className="text-pink-400 w-6 h-6 sm:w-8 sm:h-8 animate-pulse" />
          </div>
          <p className="text-gray-300 text-sm sm:text-xl mb-8">
            Production-ready React components with TypeScript
          </p>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
            <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-3 sm:p-4">
              <div className="text-xl sm:text-2xl font-bold text-purple-400">4</div>
              <div className="text-xs sm:text-sm text-gray-400">Components</div>
            </div>
            <div className="bg-pink-500/10 border border-pink-500/30 rounded-lg p-3 sm:p-4">
              <div className="text-xl sm:text-2xl font-bold text-pink-400">∞</div>
              <div className="text-xs sm:text-sm text-gray-400">Variants</div>
            </div>
            <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-3 sm:p-4">
              <div className="text-xl sm:text-2xl font-bold text-purple-400">100%</div>
              <div className="text-xs sm:text-sm text-gray-400">Responsive</div>
            </div>
            <div className="bg-pink-500/10 border border-pink-500/30 rounded-lg p-3 sm:p-4">
              <div className="text-xl sm:text-2xl font-bold text-pink-400">TS</div>
              <div className="text-xs sm:text-sm text-gray-400">Typed</div>
            </div>
          </div>
        </div>

        {/* Button Section */}
        <section className="mb-12 sm:mb-16">
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2">
              🎨 Button Component
            </h2>
            <p className="text-gray-400 text-sm sm:text-base">5 variants • 3 sizes • Multiple states</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Demo */}
            <Card variant="elevated" padding="lg" className="border border-purple-500/30 lg:col-span-2">
              <CardTitle className="text-lg sm:text-xl">Live Demo</CardTitle>
              <CardDescription className="text-xs sm:text-sm">Try all button variants</CardDescription>
              <CardContent>
                <div className="space-y-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Button variant="primary" fullWidth>Primary</Button>
                  <Button variant="secondary" fullWidth>Secondary</Button>
                  <Button variant="success" fullWidth>Success</Button>
                  <Button variant="danger" fullWidth>Danger</Button>
                  <Button variant="warning" fullWidth>Warning</Button>
                  <Button isLoading={isLoading} onClick={handleLoadingDemo} fullWidth>
                    {isLoading ? 'Loading...' : 'Loading State'}
                  </Button>
                  <Button size="sm" fullWidth>Small</Button>
                  <Button size="md" fullWidth>Medium</Button>
                  <Button size="lg" fullWidth>Large</Button>
                  <Button disabled fullWidth>Disabled</Button>
                </div>
              </CardContent>
            </Card>

            {/* Code */}
            <Card variant="elevated" padding="lg" className="border border-purple-500/30">
              <CardTitle className="text-lg sm:text-xl">Code</CardTitle>
              <CardDescription className="text-xs sm:text-sm">Import & use</CardDescription>
              <CardContent>
                <CodeBlock
                  id="button-code"
                  code={`import { Button } from '@/components/lib';

<Button variant="primary">
  Click Me
</Button>

<Button 
  isLoading={loading}
  disabled={disabled}
>
  Loading Button
</Button>`}
                />
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Card Section */}
        <section className="mb-12 sm:mb-16">
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2">
              📦 Card Component
            </h2>
            <p className="text-gray-400 text-sm sm:text-base">4 variants • Sub-components • Flexible layouts</p>
          </div>

          {/* Variants Showcase */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Default Variant */}
            <div className="space-y-3">
              <div className="text-xs sm:text-sm font-semibold text-purple-400 uppercase tracking-wide">Default Variant</div>
              <Card variant="default" padding="md" className="border border-gray-700 hover:border-gray-500 transition-colors">
                <CardTitle className="text-base sm:text-lg">Simple & Clean</CardTitle>
                <CardDescription className="text-xs sm:text-sm">Minimal styling with subtle border</CardDescription>
                <CardContent className="text-gray-300 text-xs sm:text-sm pt-2">
                  Perfect for basic content layouts. No extra effects, just clean design.
                </CardContent>
              </Card>
            </div>

            {/* Elevated Variant */}
            <div className="space-y-3">
              <div className="text-xs sm:text-sm font-semibold text-pink-400 uppercase tracking-wide">Elevated Variant</div>
              <Card variant="elevated" padding="md" className="border border-purple-500/30 hover:shadow-xl transition-shadow">
                <CardTitle className="text-base sm:text-lg">Prominent Display</CardTitle>
                <CardDescription className="text-xs sm:text-sm">Shadow creates depth and emphasis</CardDescription>
                <CardContent className="text-gray-300 text-xs sm:text-sm pt-2">
                  Great for featured content or important sections. Shadow effect stands out.
                </CardContent>
              </Card>
            </div>

            {/* Outlined Variant */}
            <div className="space-y-3">
              <div className="text-xs sm:text-sm font-semibold text-purple-400 uppercase tracking-wide">Outlined Variant</div>
              <Card variant="outlined" padding="md" className="border-2 border-purple-400 hover:border-purple-300 transition-colors">
                <CardTitle className="text-base sm:text-lg">Bold & Distinct</CardTitle>
                <CardDescription className="text-xs sm:text-sm">Strong purple border for emphasis</CardDescription>
                <CardContent className="text-gray-300 text-xs sm:text-sm pt-2">
                  Bold 2px border creates strong visual hierarchy. Great for highlights.
                </CardContent>
              </Card>
            </div>

            {/* Filled Variant */}
            <div className="space-y-3">
              <div className="text-xs sm:text-sm font-semibold text-pink-400 uppercase tracking-wide">Filled Variant</div>
              <Card variant="filled" padding="md" className="border border-purple-500/30 hover:bg-purple-900/20 transition-colors">
                <CardTitle className="text-base sm:text-lg">Rich Background</CardTitle>
                <CardDescription className="text-xs sm:text-sm">Subtle purple background color</CardDescription>
                <CardContent className="text-gray-300 text-xs sm:text-sm pt-2">
                  Background color creates visual distinction. Good for grouped content.
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Padding Variants */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="space-y-2">
              <div className="text-xs sm:text-sm font-semibold text-purple-400 uppercase">Small Padding</div>
              <Card variant="outlined" padding="sm" className="border-2 border-purple-400">
                <CardTitle className="text-sm">Compact</CardTitle>
                <CardContent className="text-xs text-gray-300">Tight spacing</CardContent>
              </Card>
            </div>
            <div className="space-y-2">
              <div className="text-xs sm:text-sm font-semibold text-purple-400 uppercase">Medium Padding</div>
              <Card variant="outlined" padding="md" className="border-2 border-purple-400">
                <CardTitle className="text-sm sm:text-base">Balanced</CardTitle>
                <CardContent className="text-xs sm:text-sm text-gray-300">Standard spacing</CardContent>
              </Card>
            </div>
            <div className="space-y-2">
              <div className="text-xs sm:text-sm font-semibold text-purple-400 uppercase">Large Padding</div>
              <Card variant="outlined" padding="lg" className="border-2 border-purple-400">
                <CardTitle className="text-base sm:text-lg">Spacious</CardTitle>
                <CardContent className="text-xs sm:text-sm text-gray-300">Generous spacing</CardContent>
              </Card>
            </div>
          </div>

          {/* Code Examples */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card variant="elevated" padding="lg" className="border border-purple-500/30">
              <CardTitle className="text-base sm:text-lg">Compound Pattern</CardTitle>
              <CardDescription className="text-xs sm:text-sm">Sub-components usage</CardDescription>
              <CardContent>
                <CodeBlock
                  id="card-compound"
                  code={`<Card variant="elevated" padding="lg">
  <CardTitle>
    Main Title
  </CardTitle>
  <CardDescription>
    Optional subtitle
  </CardDescription>
  <CardContent>
    Your content here
  </CardContent>
</Card>`}
                />
              </CardContent>
            </Card>

            <Card variant="elevated" padding="lg" className="border border-pink-500/30">
              <CardTitle className="text-base sm:text-lg">Import Example</CardTitle>
              <CardDescription className="text-xs sm:text-sm">How to import</CardDescription>
              <CardContent>
                <CodeBlock
                  id="card-import"
                  code={`import {
  Card,
  CardTitle,
  CardDescription,
  CardContent
} from '@/components/lib';

// Use in your component
function MyComponent() {
  return (
    <Card variant="outlined">
      {/* content */}
    </Card>
  );
}`}
                />
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Input Section */}
        <section className="mb-12 sm:mb-16">
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2">
              ⌨️ Input Component
            </h2>
            <p className="text-gray-400 text-sm sm:text-base">5 types • Validation • Icons • Error states</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Demo */}
            <Card variant="elevated" padding="lg" className="border border-purple-500/30">
              <CardTitle className="text-lg sm:text-xl">Input Types</CardTitle>
              <CardDescription className="text-xs sm:text-sm">Try different input types</CardDescription>
              <CardContent className="space-y-4">
                <Input
                  label="Username"
                  htmlType="text"
                  placeholder="Enter username"
                  icon={<User className="w-4 h-4 sm:w-5 sm:h-5" />}
                />
                <Input
                  label="Email"
                  htmlType="email"
                  placeholder="your@email.com"
                  icon={<Mail className="w-4 h-4 sm:w-5 sm:h-5" />}
                />
                <Input
                  label="Password"
                  htmlType="password"
                  placeholder="••••••••"
                  icon={<Lock className="w-4 h-4 sm:w-5 sm:h-5" />}
                />
              </CardContent>
            </Card>

            {/* States */}
            <Card variant="elevated" padding="lg" className="border border-purple-500/30">
              <CardTitle className="text-lg sm:text-xl">Validation States</CardTitle>
              <CardDescription className="text-xs sm:text-sm">Success, error, warning</CardDescription>
              <CardContent className="space-y-4">
                <Input
                  label="Success"
                  htmlType="text"
                  value="Valid input"
                  variant="success"
                  helperText="Looks good!"
                  readOnly
                />
                <Input
                  label="Error"
                  htmlType="text"
                  variant="error"
                  error="This field is required"
                  placeholder="Error example"
                />
                <Input
                  label="Warning"
                  htmlType="text"
                  variant="warning"
                  helperText="Please check this"
                  placeholder="Warning example"
                />
              </CardContent>
            </Card>

            {/* Textarea */}
            <Card variant="elevated" padding="lg" className="border border-purple-500/30 lg:col-span-2">
              <CardTitle className="text-lg sm:text-xl">Textarea & Code</CardTitle>
              <CardDescription className="text-xs sm:text-sm">Multi-line input example</CardDescription>
              <CardContent className="space-y-4">
                <Input
                  label="Message"
                  htmlType="textarea"
                  placeholder="Enter your message here..."
                  rows={3}
                  helperText="Maximum 500 characters"
                  icon={<MessageSquare className="w-4 h-4 sm:w-5 sm:h-5" />}
                />
                <CodeBlock
                  id="input-code"
                  code={`import { Input } from '@/components/lib';

<Input
  label="Email"
  htmlType="email"
  placeholder="your@email.com"
  icon={<Mail />}
  error="Invalid email"
  variant="error"
/>`}
                />
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Toast Section */}
        <section className="mb-12 sm:mb-16">
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2">
              🔔 Toast Notifications
            </h2>
            <p className="text-gray-400 text-sm sm:text-base">4 types • Auto-dismiss • Positions</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Demo */}
            <Card variant="elevated" padding="lg" className="border border-purple-500/30">
              <CardTitle className="text-lg sm:text-xl">Try Notifications</CardTitle>
              <CardDescription className="text-xs sm:text-sm">Click to see toasts</CardDescription>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Button
                    variant="success"
                    fullWidth
                    onClick={() => addToast(Toast.success('Success! Operation completed.'))}
                  >
                    Success
                  </Button>
                  <Button
                    variant="danger"
                    fullWidth
                    onClick={() => addToast(Toast.error('Error! Something went wrong.'))}
                  >
                    Error
                  </Button>
                  <Button
                    variant="warning"
                    fullWidth
                    onClick={() => addToast(Toast.warning('Warning! Please review.'))}
                  >
                    Warning
                  </Button>
                  <Button
                    variant="primary"
                    fullWidth
                    onClick={() => addToast(Toast.info('Info! This is informational.'))}
                  >
                    Info
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Code */}
            <Card variant="elevated" padding="lg" className="border border-purple-500/30">
              <CardTitle className="text-lg sm:text-xl">Code Example</CardTitle>
              <CardDescription className="text-xs sm:text-sm">Hook-based usage</CardDescription>
              <CardContent>
                <CodeBlock
                  id="toast-code"
                  code={`import { useToast, Toast } from '@/components/lib';

export function Page() {
  const { addToast } = useToast();

  return (
    <button onClick={() => 
      addToast(Toast.success('Done!'))
    }>
      Show Toast
    </button>
  );
}`}
                />
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Features Section */}
        <Card variant="filled" padding="lg" className="border border-purple-500/30">
          <CardTitle className="text-xl sm:text-2xl">✨ Features</CardTitle>
          <CardDescription>Everything you need for production</CardDescription>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-sm text-gray-800">
              <div className="flex items-start gap-2">
                <span className="text-purple-400 font-bold">•</span>
                <span>5 Button Variants</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-pink-400 font-bold">•</span>
                <span>3 Button Sizes</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-purple-400 font-bold">•</span>
                <span>4 Card Variants</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-pink-400 font-bold">•</span>
                <span>5 Input Types</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-purple-400 font-bold">•</span>
                <span>Input Validation States</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-pink-400 font-bold">•</span>
                <span>4 Toast Types</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-purple-400 font-bold">•</span>
                <span>Full TypeScript Support</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-pink-400 font-bold">•</span>
                <span>100% Responsive Design</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-purple-400 font-bold">•</span>
                <span>Dark Theme Included</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}