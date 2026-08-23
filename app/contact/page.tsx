import { Container } from "@/components/shared/container";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ContactForm } from "@/components/forms/contact-form";
import { getSiteConfig } from "@/services/site.service";

export default async function ContactPage() {
  const site = await getSiteConfig();
  return (
    <>
      <PageHeader>
        <Container>
          <p className="text-sm font-medium text-primary">Health Platform</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight">Kontak</h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Punya pertanyaan atau masukan? Kami ingin mendengarnya.
          </p>
        </Container>
      </PageHeader>
      <Container className="grid gap-8 py-12 lg:grid-cols-[0.7fr_1.3fr]">
        <Card className="h-fit shadow-none">
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5 text-sm">
            <div>
              <p className="font-medium">Email</p>
              <a
                className="text-primary hover:underline"
                href={`mailto:${site.contact.email}`}
              >
                {site.contact.email}
              </a>
            </div>
            {site.contact.whatsapp && (
              <div>
                <p className="font-medium">WhatsApp</p>
                <a
                  className="text-primary hover:underline"
                  href={`https://wa.me/${site.contact.whatsapp}`}
                >
                  {site.contact.whatsapp}
                </a>
              </div>
            )}
            <div>
              <p className="font-medium">Social Media</p>
              <div className="mt-2 space-y-1">
                {Object.entries(site.social).map(
                  ([name, url]) =>
                    url && (
                      <a
                        key={name}
                        className="block text-primary hover:underline"
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {name}
                      </a>
                    ),
                )}
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-none">
          <CardHeader>
            <CardTitle>Kirim pesan</CardTitle>
          </CardHeader>
          <CardContent>
            <ContactForm />
          </CardContent>
        </Card>
      </Container>
    </>
  );
}
