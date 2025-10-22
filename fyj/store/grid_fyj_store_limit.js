Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_limit_type = Jxstar.findComboData('fyj_limit_type');

	var cols = [
	{col:{header:'类型', width:100, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_limit_type
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_limit_type[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_limit_type.length; i++) {
				if (Datafyj_limit_type[i][0] == value)
					return Datafyj_limit_type[i][1];
			}
		}}, field:{name:'v_store_limit__fyj_limit_type',type:'string'}},
	{col:{header:'货品编码', width:164, sortable:true}, field:{name:'v_store_limit__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:215, sortable:true}, field:{name:'v_store_limit__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:165, sortable:true}, field:{name:'v_store_limit__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'v_store_limit__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:57, sortable:true}, field:{name:'v_store_limit__fyj_unit',type:'string'}},
	{col:{header:'库存数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_store_limit__fyj_store_num',type:'float'}},
	{col:{header:'库存上限', width:100, sortable:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'v_store_limit__fyj_upper_limit',type:'int'}},
	{col:{header:'库存下限', width:100, sortable:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'v_store_limit__fyj_lower_limit',type:'int'}},
	{col:{header:'差额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_store_limit__diff_num',type:'float'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_store_limit__fyj_product_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_store_limit__fyj_store_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_store_limit'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}