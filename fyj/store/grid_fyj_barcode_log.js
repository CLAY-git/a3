Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_water_type = Jxstar.findComboData('fyj_water_type');

	var cols = [
	{col:{header:'流水类型', width:100, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_water_type
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_water_type[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_water_type.length; i++) {
				if (Datafyj_water_type[i][0] == value)
					return Datafyj_water_type[i][1];
			}
		}}, field:{name:'fyj_barcode_log__fyj_log_type',type:'string'}},
	{col:{header:'流水日期', width:170, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d H:i:s');
		}}, field:{name:'fyj_barcode_log__fyj_log_date',type:'date'}},
	{col:{header:'仓库', width:100, sortable:true}, field:{name:'fyj_barcode_log__fyj_house_name',type:'string'}},
	{col:{header:'库位编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_barcode_log__fyj_location_code',type:'string'}},
	{col:{header:'库位', width:121, sortable:true}, field:{name:'fyj_barcode_log__fyj_location_name',type:'string'}},
	{col:{header:'来源单据号', width:187, sortable:true}, field:{name:'fyj_barcode_log__fyj_src_code',type:'string'}},
	{col:{header:'交易方', width:100, sortable:true}, field:{name:'fyj_barcode_log__fyj_trader_name',type:'string'}},
	{col:{header:'库位id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_barcode_log__fyj_location_id',type:'string'}},
	{col:{header:'仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_barcode_log__fyj_house_id',type:'string'}},
	{col:{header:'来源单据id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_barcode_log__fyj_src_id',type:'string'}},
	{col:{header:'交易方id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_barcode_log__fyj_trader_id',type:'string'}},
	{col:{header:'序列号id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_barcode_log__fyj_list_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_barcode_log__fyj_log_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_barcode_log'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}