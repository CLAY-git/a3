Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_quality_result = Jxstar.findComboData('fyj_quality_result');

	var cols = [
	{col:{header:'序号', width:75, sortable:true, align:'right',
		editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.NumberField({
			decimalPrecision:0, maxLength:22
		}),renderer:JxUtil.formatInt()}, field:{name:'fyj_quality_det__fyj_seq_no',type:'int'}},
	{col:{header:'*项目名称', width:130, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.TextField({
			maxLength:50, allowBlank:false
		})}, field:{name:'fyj_quality_det__fyj_project_name',type:'string'}},
	{col:{header:'允收标准', width:180, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:200
		})}, field:{name:'fyj_quality_det__fyj_pass_item',type:'string'}},
	{col:{header:'检验记录', width:214, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:200
		})}, field:{name:'fyj_quality_det__fyj_quality_note',type:'string'}},
	{col:{header:'*检验结果', width:100, sortable:true, defaultval:'1', align:'center',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_quality_result
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false, allowBlank:false,
			value: Datafyj_quality_result[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_quality_result.length; i++) {
				if (Datafyj_quality_result[i][0] == value)
					return Datafyj_quality_result[i][1];
			}
		}}, field:{name:'fyj_quality_det__fyj_quality_result',type:'string'}},
	{col:{header:'不良数', width:100, sortable:true, defaultval:'0', align:'right',
		editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.NumberField({
			maxLength:22
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_quality_det__fyj_rejects_num',type:'float'}},
	{col:{header:'不良率(%)', width:100, sortable:true, defaultval:'0', align:'right',
		editable:false,
		editor:new Ext.form.NumberField({
			maxLength:22
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_quality_det__fyj_rejects_rate',type:'float'}},
	{col:{header:'备注', width:215, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:200
		})}, field:{name:'fyj_quality_det__fyj_memo',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_quality_det__fyj_det_id',type:'string'}},
	{col:{header:'检验报告id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_quality_det__fyj_quality_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '0',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_process_entrust_quality_det'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}