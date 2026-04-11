import { NextRequest, NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';

export async function POST(req: NextRequest) {
  try {
    const { cpeSummary, cdSummary, chartData } = await req.json();

    const zai = await ZAI.create();

    const systemPrompt = `Eres un experto en diseño curricular cubano, especializado en carreras de Ingeniería en Telecomunicaciones y Electrónica. Analiza críticamente los datos del Plan del Proceso Docente (PPD) Plan "E" de la Universidad de Oriente. Tu análisis debe ser riguroso, basado en criterios de calidad curricular, y considerar aspectos como: distribución de carga horaria, equilibrio entre ciencias básicas y profesionales, correspondencia con el perfil de egreso, coherencia interna del plan, y comparación entre modalidades (CPE y CD). Responde SIEMPRE en español.`;

    const userPrompt = `Analiza críticamente los siguientes datos del PPD de Ingeniería en Telecomunicaciones y Electrónica (Plan "E", Universidad de Oriente).

## DATOS CPE (Curso para Trabajadores - 5.5 años)
${cpeSummary}

## DATOS CD (Curso Diurno - 5 años)
${cdSummary}

## DATOS DE GRÁFICAS
${chartData}

Proporciona un análisis estructurado con las siguientes secciones:
1. **Distribución de Carga Horaria**: Analiza cómo se distribuyen las horas entre las disciplinas. ¿Hay concentración excesiva en alguna área?
2. **Equilibrio Ciencias Básicas vs Profesionales**: Evalúa la proporción entre disciplinas generales (Marxismo, Historia, Matemática, Física) y las específicas de la carrera (Electrónica, Telecomunicaciones, Redes).
3. **Coherencia del Plan de Estudios**: ¿La secuencia de asignaturas es lógica? ¿Hay prerequisitos apropiados? ¿Las horas por asignatura son adecuadas?
4. **Análisis Comparativo CPE vs CD**: Compara ambas modalidades. ¿Las diferencias de horas son justificadas? ¿Mantienen equivalencia en competencias?
5. **Fortalezas y Debilidades**: Identifica al menos 3 fortalezas y 3 debilidades del plan.
6. **Recomendaciones**: Propone al menos 5 mejoras específicas y viables.

Sé conciso pero profundo. Usa datos concretos para respaldar cada punto.`;

    const completion = await zai.chat.completions.create({
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 4000,
    });

    const analysis = completion.choices[0]?.message?.content || 'No se pudo generar el análisis.';

    return NextResponse.json({ success: true, analysis });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Error desconocido';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
