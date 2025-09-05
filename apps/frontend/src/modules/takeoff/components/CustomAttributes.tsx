import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { useUpdateDrawing } from '../api/mutations';
import { useTakeoffStore } from '../store/takeoff-store';
import { calculateDrawingMeasurements } from '@repo/component-summary';
import { toast } from 'sonner';

// selectedImage.sacle = ScaleInfo

interface CustomAttributesProps {
  modalOpen: boolean;
  setModalOpen: (open: boolean) => void;
  setSelectedDrawingConfig: (config: any) => void;
  selectedDrawingConfig: any;
}

function CustomAttributes({
  modalOpen,
  setModalOpen,
  selectedDrawingConfig,
  setSelectedDrawingConfig,
}: CustomAttributesProps) {
  const [attributes, setAttributes] = useState(
    selectedDrawingConfig?.config?.attributes || [],
  );
  const [materials, setMaterials] = useState(
    selectedDrawingConfig?.config?.materials || [],
  );
  const updateDrawingMutation = useUpdateDrawing();
  const { paperSize, selectedImage } = useTakeoffStore();

  // @ts-ignore
  const measurements = calculateDrawingMeasurements(
    selectedDrawingConfig.config,
    //@ts-ignore
    selectedImage?.scale,
    paperSize,
  );

  const handleAttributeChange = (
    type: 'key' | 'value',
    value: string,
    index: number,
  ) => {
    const newAttributes = [...attributes];
    if (type === 'key') {
      newAttributes[index] = { ...newAttributes[index], key: value };
    } else {
      newAttributes[index] = { ...newAttributes[index], value };
    }
    setAttributes(newAttributes);
  };

  const handleMaterialChange = (
    type: 'key' | 'value' | 'formula' | 'desc',
    value: string,
    index: number,
  ) => {
    const newMaterials = [...materials];
    if (type === 'key') {
      newMaterials[index] = { ...newMaterials[index], key: value };
    } else if (type === 'formula') {
      newMaterials[index] = { ...newMaterials[index], formula: value };
      setMaterials(newMaterials);
      processFormula(value, index);
      return;
    } else if (type === 'desc') {
      newMaterials[index] = { ...newMaterials[index], desc: value };
    }
    setMaterials(newMaterials);
  };

  const processFormula = (formula: string, index: number) => {
    setMaterials((prevMaterials: any) => {
      const variablesForCal: any = { area: measurements?.area?.value };
      attributes.forEach(({ key, value }: { key: string; value: string }) => {
        if (key && value && !isNaN(Number(value))) {
          variablesForCal[key] = Number(value);
        }
      });
      prevMaterials.forEach(
        ({ key, value }: { key: string; value: string }) => {
          if (key && value && !isNaN(Number(value))) {
            variablesForCal[key] = Number(value);
          }
        },
      );
      // console.log("variablesForCal", variablesForCal);
      const evalString = `${Object.keys(variablesForCal)
        .map((key) => `const ${key}=${variablesForCal[key]};`)
        .join('')} ${formula};`;
      // console.log("EVAL STRING", evalString);
      try {
        const result = eval(evalString);
        const newMaterials = [...prevMaterials];
        newMaterials[index] = {
          ...newMaterials[index],
          value: result,
          error: null,
        };
        console.log('Formula result:', result);
        return newMaterials;
      } catch (error) {
        const newMaterials = [...prevMaterials];
        newMaterials[index] = {
          ...newMaterials[index],
          value: '',
          error: error,
        };
        console.error('Error evaluating formula:', error);
        return newMaterials;
      }
    });
  };

  return (
    <Dialog open={modalOpen} onOpenChange={setModalOpen} modal={true}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Materials & Attributes</DialogTitle>
          <DialogDescription>
            Add custom attributes and materials to the selected drawing.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4">
          <h6>Attributes ({attributes.length}) : </h6>
          <div className="grid gap-3">
            {/* @ts-ignore */}
            {attributes.map(({ key, value }, index: number) => (
              <div key={index} className="flex items-center gap-2">
                <Input
                  placeholder="attribute key"
                  type="text"
                  value={key}
                  className="text-sm font-medium"
                  onChange={(e) =>
                    handleAttributeChange('key', e.target.value, index)
                  }
                />
                <Input
                  placeholder="attribute value"
                  type="text"
                  value={value}
                  onChange={(e) =>
                    handleAttributeChange('value', e.target.value, index)
                  }
                  className="text-sm font-medium"
                />
              </div>
            ))}
            <Button
              variant="outline"
              size="sm"
              className="mt-2 w-full h-8 text-xs"
              onClick={() =>
                setAttributes([...attributes, { key: '', value: '' }])
              }
            >
              <Plus className="mr-1.5 h-3.5 w-3.5" /> Add Attribute
            </Button>
          </div>

          <h6>Materials ({materials.length}) : </h6>
          <div className="grid gap-3">
            {/* @ts-ignore */}
            {materials.map(
              // @ts-ignore
              ({ key, value, formula, desc, error }, index: number) => (
                <>
                  <div key={index} className="flex items-center gap-2">
                    <Input
                      placeholder="name"
                      type="text"
                      value={key}
                      className="text-sm font-medium"
                      onChange={(e) =>
                        handleMaterialChange('key', e.target.value, index)
                      }
                    />
                    <Input
                      placeholder="formula"
                      type="text"
                      value={formula}
                      className="text-sm font-medium"
                      onChange={(e) =>
                        handleMaterialChange('formula', e.target.value, index)
                      }
                    />
                    <Input
                      placeholder="output"
                      type="text"
                      value={value}
                      disabled
                      className="text-sm font-medium"
                    />
                  </div>
                  <Input
                    placeholder="description"
                    type="text"
                    value={desc}
                    className="text-sm font-medium"
                    onChange={(e) =>
                      handleMaterialChange('desc', e.target.value, index)
                    }
                  />
                  {error && (
                    <p key={'errror' + index} className="text-xs text-red-500">
                      Invalid formula! Please try again.
                    </p>
                  )}
                </>
              ),
            )}
            <Button
              variant="outline"
              size="sm"
              className="mt-2 w-full h-8 text-xs"
              onClick={() =>
                setMaterials([
                  ...materials,
                  { key: '', value: '56', formula: '', desc: '', error: null },
                ])
              }
            >
              <Plus className="mr-1.5 h-3.5 w-3.5" /> Add Material
            </Button>
          </div>
        </div>

        <Button
          onClick={() => {
            updateDrawingMutation.mutate(
              {
                config: {
                  ...selectedDrawingConfig.config,
                  attributes,
                  materials,
                },
                componentId: selectedDrawingConfig.componentId,
                drawingId: selectedDrawingConfig.id,
                blueprintImageId: selectedDrawingConfig.blueprintImageId,
              },
              {
                onSuccess: () => {
                  toast.success('Drawing updated successfully!');
                  setModalOpen(false);
                },
                onError: (error) => {
                  console.error('Error updating drawing:', error);
                },
              },
            );
          }}
        >
          Save Changes
        </Button>
      </DialogContent>
    </Dialog>
  );
}

export default CustomAttributes;
