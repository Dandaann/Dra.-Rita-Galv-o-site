DROP POLICY IF EXISTS "Anyone can submit contact" ON public.contact_submissions;
CREATE POLICY "Visitors can submit valid contact" ON public.contact_submissions FOR INSERT TO anon, authenticated
WITH CHECK (
  char_length(btrim(name)) BETWEEN 1 AND 100
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' AND char_length(email) <= 255
  AND char_length(btrim(message)) BETWEEN 1 AND 2000
  AND (phone IS NULL OR char_length(phone) <= 30)
  AND (area IS NULL OR area IN ('Família e Sucessões','Direito Trabalhista','Direito Previdenciário'))
);