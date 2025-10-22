Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_pur_state = Jxstar.findComboData('fyj_pur_state');

	var cols = [
	{col:{header:'*物料编码', width:153, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.ComboBox({
			maxLength:100, name:'fyj_entrust_order_out_det__fyj_product_code', 
			editable:true, hcss:'color:#0077FF;', allowBlank:false,
			triggerClass:'x-form-search-trigger', 
			listeners:{afterrender: function(combo) {
				JxSelect.initCombo('fyj_entrust_order_out_det', combo, 'node_fyj_entrust_order_out_det_editgrid');
			}}
		})}, field:{name:'fyj_entrust_order_out_det__fyj_product_code',type:'string'}},
	{col:{header:'*物料名称', width:180, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.ComboBox({
			maxLength:150, name:'fyj_entrust_order_out_det__fyj_product_name', 
			editable:true, hcss:'color:#0077FF;', allowBlank:false,
			triggerClass:'x-form-search-trigger', 
			listeners:{afterrender: function(combo) {
				JxSelect.initCombo('fyj_entrust_order_out_det', combo, 'node_fyj_entrust_order_out_det_editgrid');
			}}
		})}, field:{name:'fyj_entrust_order_out_det__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:141, sortable:true}, field:{name:'fyj_entrust_order_out_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:168, sortable:true}, field:{name:'fyj_entrust_order_out_det__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:46, sortable:true}, field:{name:'fyj_entrust_order_out_det__fyj_unit',type:'string'}},
	{col:{header:'库存可用量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_order_total_use_store__fyj_out_use_num',type:'float'}},
	{col:{header:'*领料数量', width:100, sortable:true, defaultval:'0', align:'right',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.NumberField({
			maxLength:22, allowBlank:false
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_entrust_order_out_det__fyj_pick_num',type:'float'}},
	{col:{header:'已领料数', width:100, sortable:true, defaultval:'0', align:'right',
		editable:false,
		editor:new Ext.form.NumberField({
			maxLength:22
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_entrust_order_out_det__fyj_yet_num',type:'float'}},
	{col:{header:'未领数量', width:100, sortable:true, defaultval:'0', align:'right',
		editable:false,
		editor:new Ext.form.NumberField({
			maxLength:22
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_entrust_order_out_det__fyj_not_num',type:'float'}},
	{col:{header:'备注', width:241, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:200
		})}, field:{name:'fyj_entrust_order_out_det__fyj_memo',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_entrust_order_out_det__fyj_det_id',type:'string'}},
	{col:{header:'委外单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_entrust_order_out_det__fyj_order_id',type:'string'}},
	{col:{header:'物料id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_entrust_order_out_det__fyj_product_id',type:'string'}},
	{col:{header:'出库状态', width:100, sortable:true, defaultval:'1', align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_pur_state
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_pur_state[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_pur_state.length; i++) {
				if (Datafyj_pur_state[i][0] == value)
					return Datafyj_pur_state[i][1];
			}
		}}, field:{name:'fyj_entrust_order_out_det__fyj_out_state',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_entrust_order_out_det'
	};
	
	
	config.initpage = function (gridNode) {
    var grid = gridNode.page;
    var event = gridNode.event;

    grid.on('afteredit', function (e) {
        if (e.field == 'fyj_entrust_order_out_det__fyj_pick_num') {
			var fyj_pick_num = e.record.get('fyj_entrust_order_out_det__fyj_pick_num'); //单价
			if (!fyj_pick_num || fyj_pick_num.length <= 0||parseFloat(fyj_pick_num) <= 0) {
				e.record.set('fyj_entrust_order_out_det__fyj_pick_num', '0');
				fyj_pick_num = e.record.get('fyj_entrust_order_out_det__fyj_pick_num'); //采购数量
			}
			e.record.set('fyj_entrust_order_out_det__fyj_not_num', fyj_pick_num);
        }
    });
};
		
	return new Jxstar.GridNode(config);
}