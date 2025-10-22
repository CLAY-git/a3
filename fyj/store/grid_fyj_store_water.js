Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_water_type = Jxstar.findComboData('fyj_water_type');

	var cols = [
	{col:{header:'序号', width:69, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_store_water__fyj_seq_no',type:'int'}},
	{col:{header:'记账日期', width:150, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d H:i:s');
		}}, field:{name:'fyj_store_water__fyj_water_date',type:'date'}},
	{col:{header:'流水类型', width:114, sortable:true, align:'center',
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
		}}, field:{name:'fyj_store_water__fyj_water_type',type:'string'}},
	{col:{header:'来源单号', width:168, sortable:true}, field:{name:'fyj_store_water__fyj_src_code',type:'string'}},
	{col:{header:'仓库', width:92, sortable:true}, field:{name:'fyj_store_water__fyj_house_name',type:'string'}},
	{col:{header:'交易方', width:197, sortable:true}, field:{name:'fyj_store_water__fyj_trader_name',type:'string'}},
	{col:{header:'期初数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_store_water__fyj_init_num',type:'float'}},
	{col:{header:'本期数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_store_water__fyj_src_num',type:'float'}},
	{col:{header:'期末数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_store_water__fyj_end_num',type:'float'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_store_water__fyj_water_id',type:'string'}},
	{col:{header:'来源id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_store_water__fyj_src_id',type:'string'}},
	{col:{header:'仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_store_water__fyj_house_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_store_water__fyj_product_id',type:'string'}},
	{col:{header:'库存id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_store_water__fyj_store_id',type:'string'}},
	{col:{header:'单价', width:118, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_store_water__fyj_price',type:'float'}},
	{col:{header:'期初金额', width:122, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_store_water__fyj_init_money',type:'float'}},
	{col:{header:'本期金额', width:124, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_store_water__fyj_src_money',type:'float'}},
	{col:{header:'结余金额', width:131, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_store_water__fyj_end_money',type:'float'}},
	{col:{header:'交易方id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_store_water__fyj_trader_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_store_water'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}