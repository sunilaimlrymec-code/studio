'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { moderateContent } from './actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ShieldCheck, ShieldX } from 'lucide-react';
import { Label } from '@/components/ui/label';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Analyzing...' : 'Analyze Content'}
    </Button>
  );
}

export default function ModerationPage() {
  const initialState = null;
  const [state, formAction] = useFormState(moderateContent, initialState);

  return (
    <div className="max-w-2xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <header className="mb-8">
        <h1 className="text-4xl font-headline font-bold tracking-tight text-foreground">
          Content Moderation
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Use our AI-powered tool to check if content complies with our community guidelines.
        </p>
      </header>
      <Card>
        <form action={formAction}>
          <CardHeader>
            <CardTitle>Moderation Tool</CardTitle>
            <CardDescription>
              Enter any text below to check for violations like hate speech, harassment, or spam.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid w-full gap-2">
              <Label htmlFor="content">Text to analyze</Label>
              <Textarea
                id="content"
                name="content"
                placeholder="Enter text here..."
                rows={5}
                required
              />
            </div>
          </CardContent>
          <CardFooter className="flex justify-end">
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>

      {state && (
        <div className="mt-8">
          <h2 className="text-2xl font-headline font-semibold mb-4">Analysis Result</h2>
          {state.isViolation ? (
            <Alert variant="destructive">
              <ShieldX className="h-4 w-4" />
              <AlertTitle>Violation Detected</AlertTitle>
              <AlertDescription>
                <p className="font-semibold">Category: {state.category}</p>
                <p>Reason: {state.reason}</p>
              </AlertDescription>
            </Alert>
          ) : (
            <Alert>
              <ShieldCheck className="h-4 w-4" />
              <AlertTitle>No Violations Found</AlertTitle>
              <AlertDescription>
                This content appears to be compliant with our community guidelines.
              </AlertDescription>
            </Alert>
          )}
        </div>
      )}
    </div>
  );
}
