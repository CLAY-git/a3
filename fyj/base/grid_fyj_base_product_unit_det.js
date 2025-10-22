Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_unit_type = Jxstar.findComboData('fyj_unit_type');

	var cols = [
	{col:{header:'类型', width:100, sortable:true, defaultval:'2', align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_unit_type
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_unit_type[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_unit_type.length; i++) {
				if (Datafyj_unit_type[i][0] == value)
					return Datafyj_unit_type[i][1];
			}
		}}, field:{name:'fyj_base_product_unit_det__fyj_unit_type',type:'string'}},
	{col:{header:'*单位', width:100, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.TextField({
			maxLength:50, allowBlank:false
		})}, field:{name:'fyj_base_product_unit_det__fyj_type_unit',type:'string'}},
	{col:{header:'*换算率', width:131, sortable:true, align:'right',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.NumberField({
			decimalPrecision:0, maxLength:22, allowBlank:false
		}),renderer:JxUtil.formatInt()}, field:{name:'fyj_base_product_unit_det__fyj_conversion_rate',type:'int'}},
	{col:{header:'换算单位', width:140, sortable:true}, field:{name:'fyj_base_product_unit_det__fyj_conversion_unit',type:'string'}},
	{col:{header:'换算说明', width:161, sortable:true}, field:{name:'fyj_base_product_unit_det__fyj_illustrate',type:'string'}},
	{col:{header:'包装条码', width:153, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:50
		})}, field:{name:'fyj_base_product_unit_det__fyj_unit_barcode',type:'string'}},
	{col:{header:'*扫描数量', width:145, sortable:true, defaultval:'1', align:'right',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.NumberField({
			maxLength:22, allowBlank:false
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_base_product_unit_det__fyj_scan_num',type:'float'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_product_unit_det__fyj_product_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_product_unit_det__fyj_det_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_base_product_unit_det'
	};
	
	
	config.initpage = function(gridNode){
    var grid = gridNode.page;
    var event = gridNode.event;
    
    
    event.on('beforecreate', function(ge){
        var myGrid = this.grid;
        var record = myGrid.store.getAt(0);
        var pf = JxUtil.getParentForm(myGrid);
        var fyj_unit=pf.get('fyj_base_product__fyj_unit');
		if(fyj_unit!=null||fyj_unit.length>0){
            record.set('fyj_base_product_unit_det__fyj_conversion_unit', fyj_unit);
        }
    });
    
    event.on('beforecreate2', function(ge){
        var myGrid = this.grid;
        var record = myGrid.store.getAt(0);
        var pf = JxUtil.getParentForm(myGrid);
        var fyj_is_multiunit=pf.get('fyj_base_product__fyj_is_multiunit');
        if(fyj_is_multiunit!='1'){
            JxHint.alert("此存货未开启多单位，不能新增");
            return false;
        }
    });
    
    grid.on('beforeedit', function(e){
       	if(e.field!='fyj_base_product_unit_det__fyj_scan_num'){
            var fyj_unit_type = e.record.get('fyj_base_product_unit_det__fyj_unit_type');
            if (fyj_unit_type == '1') {
                return false;
            }
        }
    });
}
		
	return new Jxstar.GridNode(config);
}